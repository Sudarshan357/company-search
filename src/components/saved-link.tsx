"use client";

import Link from "next/link";
import { BookmarkIcon } from "./save-button";
import { useSaved } from "./use-saved";

/** In the top of every page. */
export function SavedLink() {
  const count = useSaved()?.length ?? 0;
  return (
    <Link
      href="/saved"
      prefetch={false}
      className="inline-flex min-h-12 items-center gap-1.5 font-semibold text-accent underline-offset-4 hover:underline"
    >
      <BookmarkIcon className="size-4.5 max-md:hidden" />
      Saved
      <span className="min-w-6 rounded-full bg-tile px-1.5 text-center text-on-tile tabular-nums">
        {count}
      </span>
    </Link>
  );
}
