"use client";

import Link from "next/link";
import { useState } from "react";
import { BookmarkIcon } from "./save-button";
import { useSaved } from "./use-saved";

/** In the top of every page. */
export function SavedLink() {
  const count = useSaved()?.length ?? null;
  const [last, setLast] = useState(count);
  const [changes, setChanges] = useState(0);
  if (count !== last) {
    setLast(count);
    // The first count comes from opening the page, not from a change.
    if (last !== null) setChanges(changes + 1);
  }
  return (
    <Link
      href="/saved"
      prefetch={false}
      className="inline-flex min-h-12 items-center gap-1.5 font-semibold text-accent underline-offset-4 hover:underline"
    >
      <BookmarkIcon className="size-4.5 max-md:hidden" />
      Saved
      {/* A new key starts the bounce again. */}
      <span
        key={changes}
        data-count
        className={`min-w-6 rounded-full bg-tile px-1.5 text-center text-on-tile tabular-nums ${changes > 0 ? "count-bounce" : ""}`}
      >
        {count ?? 0}
      </span>
    </Link>
  );
}
