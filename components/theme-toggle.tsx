"use client";

import { useEffect } from "react";

function SunIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="2.7" />
      <path d="M8 1v1.7M8 13.3V15M1 8h1.7M13.3 8H15M3 3l1.2 1.2M11.8 11.8L13 13M13 3l-1.2 1.2M4.2 11.8L3 13" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M13.4 9.6A5.8 5.8 0 0 1 6.4 2.6a5.8 5.8 0 1 0 7 7z" />
    </svg>
  );
}

/**
 * Light/dark switch for the header.
 *
 * The theme itself is applied before paint by `ThemeScript`, which writes
 * `data-theme` on <html>. Both the icon state and the visible label are driven
 * by CSS off that attribute, so the button renders correctly on the server and
 * never flashes a placeholder while React hydrates — the click handler only
 * needs to flip the attribute.
 */
export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  useEffect(() => {
    // Follow the OS only while the visitor has not made an explicit choice.
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      try {
        if (localStorage.getItem("sahajbooks-theme")) return;
      } catch {
        return;
      }
      const value = query.matches ? "dark" : "light";
      document.documentElement.dataset.theme = value;
      document.documentElement.style.colorScheme = value;
    };

    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";

    root.dataset.theme = next;
    root.style.colorScheme = next;

    try {
      localStorage.setItem("sahajbooks-theme", next);
    } catch {
      /* Private browsing can deny storage; the session still switches. */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light or dark mode"
      title="Toggle light or dark mode"
      className={`theme-toggle ${compact ? "theme-toggle--compact" : ""}`}
    >
      <span className="theme-toggle__icons" aria-hidden="true">
        <span className="theme-toggle__icon theme-toggle__icon--sun">
          <SunIcon />
        </span>
        <span className="theme-toggle__icon theme-toggle__icon--moon">
          <MoonIcon />
        </span>
      </span>
      <span className="theme-toggle__label">
        <span className="theme-toggle__label--light">Light</span>
        <span className="theme-toggle__label--dark">Dark</span>
      </span>
    </button>
  );
}
