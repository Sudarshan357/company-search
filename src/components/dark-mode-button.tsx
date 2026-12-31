"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import { THEME_KEY } from "../lib/theme";

const isDark = () => document.documentElement.dataset.theme === "dark";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

function toggle() {
  const dark = !isDark();
  if (dark) document.documentElement.dataset.theme = "dark";
  else delete document.documentElement.dataset.theme;
  try {
    localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
  } catch {
    // Storage can be blocked. The choice then lasts until the page is loaded again.
  }
}

/** All the colours are in globals.css. This only says which set to use. */
export function DarkModeButton() {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);
  // An unknown company number gets its whole page built in the browser, which drops the theme that
  // the script set. This puts it back before that page is drawn.
  useLayoutEffect(() => {
    try {
      if (localStorage.getItem(THEME_KEY) === "dark") document.documentElement.dataset.theme = "dark";
    } catch {}
  }, []);
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      onClick={toggle}
      className="grid size-11 shrink-0 place-items-center rounded-xl border border-line text-accent hover:bg-hover"
    >
      {/* CSS picks the icon, so it is right before this code has loaded. */}
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="size-5.25 fill-none stroke-current stroke-2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path className="dark:hidden" d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" />
        <g className="hidden dark:block">
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
        </g>
      </svg>
    </button>
  );
}
