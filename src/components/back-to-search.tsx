"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { recallPageParams } from "../lib/last-search";

/** Someone who opened a shared link has no results to go back to. */
export function BackToSearch() {
  const [params, setParams] = useState("");
  useEffect(() => setParams(recallPageParams()), []);

  return (
    <Link
      href={params ? `/?${params}` : "/"}
      className="inline-flex min-h-12 items-center font-semibold text-accent underline-offset-4 hover:underline"
    >
      {params ? "Back to results" : "Search companies"}
    </Link>
  );
}
