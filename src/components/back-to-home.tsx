"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import { askForSearchFocus } from "../lib/focus-search";

/** `onHome` is for the search page, which goes home without leaving. A new tab still opens normally. */
export function BackToHome({ onHome }: { onHome?: () => void }) {
  function onClick(e: MouseEvent) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (!onHome) return askForSearchFocus();
    e.preventDefault();
    onHome();
  }
  return (
    <Link
      href="/"
      onClick={onClick}
      className="inline-flex min-h-12 items-center gap-2 font-semibold text-accent underline-offset-4 hover:underline"
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="size-5 fill-none stroke-current stroke-2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 12H5M11 5l-7 7 7 7" />
      </svg>
      Back to home
    </Link>
  );
}
