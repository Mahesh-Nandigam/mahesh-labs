"use client";

import { useState, useSyncExternalStore } from "react";
import styles from "./guide.module.css";

const storageKey = "maheshlabs.gsoc.2027.saved";
let fallback: string | undefined;
function read() {
  if (fallback !== undefined) return fallback;
  try {
    return localStorage.getItem(storageKey) || "";
  } catch {
    return "";
  }
}
function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  window.addEventListener("gsoc-saved", refresh);
  return () => {
    window.removeEventListener("storage", refresh);
    window.removeEventListener("gsoc-saved", refresh);
  };
}
export function useSaved() {
  const value = useSyncExternalStore(subscribe, read, () => "");
  return {
    saved: new Set(value.split(",").filter(Boolean)),
    temporary: fallback !== undefined,
  };
}
export function Bookmark({ active = false }: { active?: boolean }) {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill={active ? "currentColor" : "none"}
      aria-hidden="true"
    >
      <path
        d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}
export function Save({
  slug,
  name,
  label = false,
  onRemove,
}: {
  slug: string;
  name: string;
  label?: boolean;
  onRemove?: () => void;
}) {
  const { saved, temporary } = useSaved();
  const active = saved.has(slug);
  function toggle() {
    const selected = new Set(read().split(",").filter(Boolean));
    if (selected.has(slug)) selected.delete(slug);
    else selected.add(slug);
    const value = [...selected].join(",");
    try {
      localStorage.setItem(storageKey, value);
      fallback = undefined;
    } catch {
      fallback = value;
    }
    window.dispatchEvent(new Event("gsoc-saved"));
    if (active) onRemove?.();
  }
  return (
    <button
      type="button"
      className={label ? styles.saveText : styles.save}
      aria-pressed={active}
      aria-label={`Save ${name}`}
      title={
        active && temporary
          ? "Saved until you reload. Click to remove."
          : active
            ? "Remove from saved"
            : "Save organization"
      }
      onClick={toggle}
    >
      <Bookmark active={active} />
      {label && (active ? "Saved" : "Save")}
    </button>
  );
}
export function Logo({ src, name }: { src: string; name: string }) {
  const [broken, setBroken] = useState(false);
  return (
    <span className={styles.logo} aria-hidden="true">
      {src && !broken ? (
        <img
          alt=""
          src={src}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setBroken(true)}
        />
      ) : (
        name.slice(0, 2).toUpperCase()
      )}
    </span>
  );
}
