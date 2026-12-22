"use client";

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import Link from "next/link";
import type { Summary } from "@/lib/gsoc";
import { SearchIcon } from "@/components/icons";
import { Logo } from "./shared";
import { matchingChoices, type Choice } from "./filters";
import s from "./controls.module.css";

const paths = {
  arrow: "M5 12h14m-6-6 6 6-6 6",
  back: "M19 12H5m6-6-6 6 6 6",
  check: "m5 12 4 4L19 6",
  close: "M6 6l12 12M18 6 6 18",
  chevron: "m6 9 6 6 6-6",
  filters:
    "M3 7h3m4 0h11M3 17h10m4 0h4M6 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0M13 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0",
  sort: "M8 20V4m-4 4 4-4 4 4m4-4v16m-4-4 4 4 4-4",
  reset: "M4 4v6h6m-6 0a8 8 0 1 1 2 8",
  local: "M4 16V5h16v11M2 19h20M9 9l2 2-2 2m4 0h2",
  browser: "M3 5h18v14H3zM3 9h18M6 7h.1M9 7h.1",
  guidance: "M5 3h10l4 4v14H5zM14 3v5h5M9 12h6M9 16h4",
  orientation:
    "M12 6C8 4 5 4 2 5v13c3-1 6-1 10 1 4-2 7-2 10-1V5c-3-1-6-1-10 1v13",
  archive: "M3 4h18v4H3zM5 8v12h14V8M10 12h4",
};

export function Icon({
  name,
  size = 18,
}: {
  name: keyof typeof paths;
  size?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}

// Both editable search and select-only controls keep focus on their trigger.
function useListbox(
  count: number,
  onChoose: (index: number) => void,
  selected = -1,
) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const index = active < count ? active : -1;
  const choiceId = (i: number) => id + "-" + i;
  function show(i = selected) {
    setActive(i);
    setOpen(true);
  }
  function close() {
    setOpen(false);
    setActive(-1);
  }
  function choose(i: number) {
    if (i >= 0 && i < count) onChoose(i);
    close();
  }
  useEffect(() => {
    if (!open) return;
    function outside(event: Event) {
      if (!root.current?.contains(event.target as Node)) close();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);
  useLayoutEffect(() => {
    const popup = list.current;
    const field = root.current;
    if (!open || !popup || !field) return;
    function place() {
      if (!popup || !field) return;
      const { top, bottom } = field.getBoundingClientRect();
      const viewport = window.visualViewport;
      const offset = viewport?.offsetTop ?? 0;
      const space = (viewport?.height ?? window.innerHeight) + offset - bottom;
      const above =
        space < Math.min(popup.scrollHeight + 14, 260) && top - offset > space;
      popup.dataset.side = above ? "above" : "below";
      popup.style.maxHeight =
        Math.min(360, Math.max(92, (above ? top - offset : space) - 14)) + "px";
    }
    place();
    window.addEventListener("resize", place);
    window.visualViewport?.addEventListener("resize", place);
    window.visualViewport?.addEventListener("scroll", place);
    return () => {
      window.removeEventListener("resize", place);
      window.visualViewport?.removeEventListener("resize", place);
      window.visualViewport?.removeEventListener("scroll", place);
    };
  }, [open, count]);
  useLayoutEffect(() => {
    if (!open || index < 0) return;
    const container = list.current;
    const item = document.getElementById(choiceId(index));
    if (!container || !item) return;
    const y = item.offsetTop;
    if (y < container.scrollTop) container.scrollTop = y;
    else if (
      y + item.offsetHeight >
      container.scrollTop + container.clientHeight
    )
      container.scrollTop = y + item.offsetHeight - container.clientHeight;
  }, [open, index]);
  function onKeyDown(e: KeyboardEvent) {
    if (e.nativeEvent.isComposing || e.metaKey || e.ctrlKey) return;
    const editable = e.currentTarget.tagName === "INPUT";
    if (e.key === "Tab") {
      close();
      return;
    }
    if (e.key === "Escape" && open) {
      e.preventDefault();
      e.stopPropagation();
      close();
      return;
    }
    if (["ArrowDown", "ArrowUp"].includes(e.key)) {
      e.preventDefault();
      if (!count) return;
      const dir = e.key === "ArrowDown" ? 1 : -1;
      if (!open) show(selected >= 0 ? selected : dir === 1 ? 0 : count - 1);
      else
        setActive(
          index < 0
            ? dir === 1
              ? 0
              : count - 1
            : (index + dir + count) % count,
        );
    } else if (!editable && (e.key === "Home" || e.key === "End")) {
      e.preventDefault();
      show(e.key === "End" ? count - 1 : 0);
    } else if (e.key === "Enter" || (!editable && e.key === " ")) {
      e.preventDefault();
      if (open) choose(index);
      else if (!editable) show();
    }
  }
  const trigger = {
    role: "combobox",
    "aria-expanded": open,
    "aria-controls": open ? id : undefined,
    "aria-activedescendant": open && index >= 0 ? choiceId(index) : undefined,
    "aria-haspopup": "listbox" as const,
    onKeyDown,
  };
  const popup = { ref: list, role: "listbox", id, className: s.popup };
  const option = (i: number) => ({
    role: "option",
    id: choiceId(i),
    "data-active": index === i,
    className: s.option,
    "aria-selected": i === selected,
    onMouseDown: (e: React.MouseEvent) => e.preventDefault(),
    onMouseMove: () => setActive(i),
  });
  return { root, open, index, show, close, choose, trigger, popup, option };
}

export function Picker({
  label,
  value,
  options,
  onChange,
  variant = "filter",
  numeric = false,
}: {
  label: string;
  value: string;
  options: Choice[];
  onChange: (v: string) => void;
  variant?: "filter" | "sort" | "page";
  numeric?: boolean;
}) {
  const [draft, setDraft] = useState("");
  const current = options.find((o) => o.value === value) ?? options[0];
  const page = variant === "page";
  const searchable = options.length >= 7;
  const choices = searchable ? matchingChoices(options, draft, page) : options;
  const box = useListbox(
    choices.length,
    (i) => onChange(choices[i].value),
    choices.indexOf(current),
  );
  const labelId = useId();
  const typeahead = useRef({ keys: "", last: 0 });
  useEffect(() => {
    if (!box.open) setDraft("");
  }, [box.open]);
  const text = variant === "filter";
  return (
    <div className={`${s.picker} ${s[variant]}`}>
      <span className={text ? s.label : "sr-only"} id={labelId}>
        {label}
      </span>
      <div className={s.anchor} ref={box.root}>
        {searchable ? (
          <div className={s.control} data-filled={!!value} data-open={box.open}>
            {!page && <SearchIcon />}
            <input
              {...box.trigger}
              aria-labelledby={labelId}
              aria-autocomplete="list"
              autoComplete="off"
              spellCheck={false}
              inputMode={page || numeric ? "numeric" : "search"}
              enterKeyHint={page ? "go" : "done"}
              value={box.open ? draft : current.label}
              title={box.open ? undefined : current.label}
              placeholder={
                box.open
                  ? page
                    ? "#"
                    : numeric
                      ? "Search years"
                      : "Type to filter…"
                  : undefined
              }
              onClick={() => {
                if (!box.open) box.show();
              }}
              onKeyDown={(event) => {
                if (!box.open && !event.nativeEvent.isComposing) {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    box.show();
                    return;
                  }
                  if (
                    (event.key.length === 1 &&
                      !event.metaKey &&
                      !event.ctrlKey) ||
                    event.key === "Backspace" ||
                    event.key === "Delete"
                  ) {
                    event.currentTarget.select();
                  }
                }
                box.trigger.onKeyDown(event);
              }}
              onPaste={(event) => {
                if (!box.open) event.currentTarget.select();
              }}
              onChange={(e) => {
                setDraft(e.target.value);
                box.show(0);
              }}
              onFocus={(e) => e.target.select()}
            />
            <Icon name="chevron" size={16} />
          </div>
        ) : (
          <button
            {...box.trigger}
            type="button"
            className={s.control}
            data-filled={!!value}
            data-open={box.open}
            aria-labelledby={labelId}
            onClick={() => (box.open ? box.close() : box.show())}
            onKeyDown={(e) => {
              box.trigger.onKeyDown(e);
              if (
                e.defaultPrevented ||
                e.key.length !== 1 ||
                e.altKey ||
                e.metaKey ||
                e.ctrlKey
              )
                return;
              const now = Date.now();
              const keys =
                (now - typeahead.current.last < 650
                  ? typeahead.current.keys
                  : "") + e.key.toLowerCase();
              typeahead.current = { keys, last: now };
              const i = choices.findIndex((o) =>
                o.label.toLowerCase().startsWith(keys),
              );
              if (i >= 0) box.show(i);
            }}
          >
            {variant === "sort" && <Icon name="sort" size={16} />}
            <span>{current.label}</span>
            <Icon name="chevron" size={16} />
          </button>
        )}
        {box.open && (
          <div {...box.popup} aria-labelledby={labelId}>
            {choices.map((option, i) => (
              <div
                key={option.value}
                {...box.option(i)}
                onClick={() => box.choose(i)}
              >
                <span>{option.label}</span>
                {option.value === current.value && (
                  <Icon name="check" size={16} />
                )}
              </div>
            ))}
            {!choices.length && (
              <div className={s.noMatches} role="status">
                {page ? "No page" : "No matching options"}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function GuideSearch({
  value,
  onChange,
  matches,
  suffix,
}: {
  value: string;
  onChange: (text: string) => void;
  matches: Summary[];
  suffix: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const suggestions = matches.slice(0, 5);
  const box = useListbox(suggestions.length, (i) => links.current[i]?.click());
  useEffect(() => {
    function shortcut(e: globalThis.KeyboardEvent) {
      if (
        e.key !== "/" ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        e.defaultPrevented ||
        document.querySelector('dialog[open],[aria-modal="true"]')
      )
        return;
      if (
        e.target instanceof HTMLElement &&
        e.target.closest(
          'input,textarea,select,[role="combobox"],[contenteditable]',
        )
      )
        return;
      e.preventDefault();
      input.current?.focus();
    }
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);
  return (
    <div
      className={s.search}
      ref={box.root}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          input.current?.focus();
          if (!box.open) box.show(-1);
        }
      }}
    >
      <SearchIcon />
      <input
        {...box.trigger}
        ref={input}
        type="text"
        autoComplete="off"
        spellCheck={false}
        enterKeyHint="search"
        aria-label="Search organizations, tools or topics"
        aria-autocomplete="list"
        aria-keyshortcuts="/"
        placeholder="Search organizations, tools or topics"
        maxLength={100}
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          box.show(-1);
        }}
        onFocus={() => box.show(-1)}
        onClick={() => {
          if (!box.open) box.show(-1);
        }}
        onKeyDown={(e) => {
          box.trigger.onKeyDown(e);
          if (!e.nativeEvent.isComposing && e.key === "Enter" && box.index < 0)
            input.current?.blur();
        }}
      />
      {value ? (
        <button
          className={s.clear}
          aria-label="Clear search"
          type="button"
          onClick={() => {
            onChange("");
            input.current?.focus();
            box.close();
          }}
        >
          <Icon name="close" />
        </button>
      ) : (
        <kbd>/</kbd>
      )}
      {box.open && (
        <div {...box.popup} aria-label="Organization suggestions">
          <div className={s.caption} role="presentation">
            {value.trim() ? "Matching guides" : "Explore guides"}
          </div>
          {suggestions.map((org, i) => (
            <Link
              key={org.slug}
              {...box.option(i)}
              aria-selected={box.index === i}
              prefetch={false}
              tabIndex={-1}
              ref={(a) => {
                links.current[i] = a;
              }}
              onClick={box.close}
              href={`/academy/programs/google-summer-of-code/${org.slug}/${suffix}`}
            >
              <Logo src={org.logo} name={org.name} />
              <span>
                {org.name}
                <small>{org.topics.slice(0, 3).join(" · ")}</small>
              </span>
              <Icon name="arrow" />
            </Link>
          ))}
          {!suggestions.length && (
            <div className={s.noMatches} role="status">
              No guides match. Try a different term or clear a filter.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
