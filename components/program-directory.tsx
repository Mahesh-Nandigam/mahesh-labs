"use client";

import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { Icon, Picker } from "@/app/academy/programs/google-summer-of-code/controls";
import controls from "@/app/academy/programs/google-summer-of-code/controls.module.css";
import { shortDate } from "@/app/academy/programs/google-summer-of-code/filters";
import s from "@/app/academy/programs/google-summer-of-code/guide.module.css";
import { Logo } from "@/app/academy/programs/google-summer-of-code/shared";
import type { DirectoryItem } from "@/lib/program-projects";
import { SearchIcon } from "./icons";

export interface DirectoryFilter {
  key: string;
  label: string;
  all: string;
  options: string[];
}

const pageSize = 24;

/** The GSoC directory's search, filters and cards, for programs with simpler data. */
export function ProgramDirectory({
  items,
  filters,
  sizeLabel,
  note,
  placeholder,
}: {
  items: DirectoryItem[];
  filters: DirectoryFilter[];
  sizeLabel: string;
  note: string;
  placeholder: string;
}) {
  const [query, setQuery] = useState("");
  const [chosen, setChosen] = useState<Record<string, string>>({});
  const [order, setOrder] = useState("size");
  const [limit, setLimit] = useState(pageSize);
  const [show, setShow] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const active = Object.values(chosen).filter(Boolean).length;
  const results = items
    .filter((item) => {
      const text = [
        item.name,
        item.description,
        ...item.facts,
        ...item.tags,
        ...Object.values(item.filters).flat(),
      ]
        .join(" ")
        .toLowerCase();
      return (
        words.every((word) => text.includes(word)) &&
        filters.every(
          ({ key }) => !chosen[key] || item.filters[key].includes(chosen[key]),
        )
      );
    })
    .sort(
      (a, b) =>
        (order === "size" && b.size - a.size) ||
        (order === "last" && b.last.localeCompare(a.last)) ||
        a.name.localeCompare(b.name),
    );

  function reset() {
    setQuery("");
    setChosen({});
    setLimit(pageSize);
  }

  return (
    <section className={s.directory} aria-label="Project directory">
      <div className={s.tools}>
        <div className={controls.search}>
          <SearchIcon />
          <input
            ref={input}
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setLimit(pageSize);
            }}
            placeholder={placeholder}
            aria-label={placeholder}
            autoComplete="off"
          />
        </div>
        <button
          className={s.mobileFilter}
          type="button"
          onClick={() => setShow(!show)}
          aria-expanded={show}
          aria-controls="project-filters"
        >
          <Icon name="filters" /> Filters {active > 0 && <span>{active}</span>}
          <Icon name="chevron" size={15} />
        </button>
      </div>
      <div className={s.layout}>
        <aside
          id="project-filters"
          className={`${s.filters} ${show ? s.open : ""}`}
          style={
            {
              "--filters-height": `${60 + filters.length * 86}px`,
            } as CSSProperties
          }
        >
          <div className={s.filterHeading}>
            <h2>Filters</h2>
            <button type="button" disabled={!active && !query} onClick={reset}>
              <Icon name="reset" size={14} /> Reset
            </button>
          </div>
          {filters.map(({ key, label, all, options }) => (
            <Picker
              key={key}
              label={label}
              value={chosen[key] ?? ""}
              onChange={(value) => {
                setChosen({ ...chosen, [key]: value });
                setLimit(pageSize);
              }}
              options={[
                { value: "", label: all },
                ...options.map((value) => ({ value, label: value })),
              ]}
            />
          ))}
        </aside>
        <div className={s.results}>
          <div className={s.resultHead}>
            <h2 aria-live="polite">
              {results.length} {results.length === 1 ? "project" : "projects"}
            </h2>
            <Picker
              label="Sort"
              variant="sort"
              value={order}
              onChange={setOrder}
              options={[
                { value: "size", label: sizeLabel },
                { value: "name", label: "Name A–Z" },
                { value: "last", label: "Latest commit" },
              ]}
            />
          </div>
          <p className={s.note}>{note}</p>
          {!results.length && (
            <div className={s.empty}>
              <h3>No matching projects</h3>
              <p>Try another term or remove a filter.</p>
              <button
                className="button button-blue"
                type="button"
                onClick={() => {
                  reset();
                  input.current?.focus();
                }}
              >
                Browse all projects
              </button>
            </div>
          )}
          <div className={s.grid}>
            {results.slice(0, limit).map((item) => {
              const external = item.href.startsWith("https:");
              return (
                <article className={s.card} key={item.slug}>
                  <div className={s.cardTop}>
                    <Logo src={item.logo} name={item.name} />
                    <h3>
                      <Link
                        href={item.href}
                        prefetch={false}
                        {...(external && {
                          target: "_blank",
                          rel: "noopener noreferrer",
                        })}
                      >
                        {item.name}
                      </Link>
                    </h3>
                  </div>
                  <p>{item.description}</p>
                  <div className={s.guideType}>
                    {item.facts.map((fact) => (
                      <span key={fact}>{fact}</span>
                    ))}
                  </div>
                  <div className={s.tags}>
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <small className={s.commitDate}>
                    Last commit · {shortDate(item.last)}
                  </small>
                  <div className={s.cardFoot}>
                    <span>{item.status}</span>
                    <Icon name="arrow" size={19} />
                  </div>
                </article>
              );
            })}
          </div>
          {results.length > limit && (
            <button
              className="button button-outline directory-more"
              type="button"
              onClick={() => setLimit(limit + pageSize)}
            >
              Show more projects
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
