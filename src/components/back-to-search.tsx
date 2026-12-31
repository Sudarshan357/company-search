"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { recallPageParams } from "../lib/last-search";

/**
 * Someone who opened a shared link has no results to go back to. `onlyResults` leaves the link out
 * then, for a page that already has a way home.
 */
export function BackToSearch({ onlyResults }: { onlyResults?: boolean }) {
  const [params, setParams] = useState("");
  useEffect(() => setParams(recallPageParams()), []);

  if (onlyResults && !params) return null;
  return (
    <Link
      href={params ? `/?${params}` : "/"}
      className="inline-flex min-h-12 items-center font-semibold text-accent underline-offset-4 hover:underline"
    >
      {params ? "Back to results" : "Search companies"}
    </Link>
  );
}
