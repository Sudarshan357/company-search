"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MAX_QUERY_LENGTH } from "../lib/search/limits";

/** A plain form, so it works even before the page's script has loaded. */
export function NotFoundSearch({ isCompany }: { isCompany: boolean }) {
  const lastPart = usePathname().split("/").at(-1) ?? "";
  const typed = isCompany ? lastPart : "";
  return (
    <main className="mx-auto w-full max-w-5xl px-4 pt-8 pb-16 md:px-8 md:pt-14">
      <h1 className="text-3xl leading-tight font-bold tracking-tight text-balance md:text-4xl">
        {isCompany ? "Company not found" : "Page not found"}
      </h1>
      <p className="mt-2 max-w-prose text-lg break-words">
        {isCompany ? (
          <>
            No company in the list has the number <span className="font-mono text-base break-all">{typed}</span>.
            Search below to find the closest number, or type the name instead.
          </>
        ) : (
          "This address doesn’t lead anywhere. Search for a company instead."
        )}
      </p>
      <form action="/" role="search" className="mt-6">
        <label htmlFor="q" className="text-sm font-medium">
          Company name, old name or company number
        </label>
        <div className="mt-1 flex flex-col gap-3 sm:flex-row">
          <input
            id="q"
            name="q"
            type="text"
            required
            maxLength={MAX_QUERY_LENGTH}
            enterKeyHint="search"
            autoComplete="off"
            spellCheck={false}
            defaultValue={typed.slice(0, MAX_QUERY_LENGTH)}
            className="h-14 w-full rounded-lg border-2 border-ink bg-sheet px-4 text-lg"
          />
          <button
            type="submit"
            className="h-14 shrink-0 rounded-lg bg-accent px-8 text-lg font-semibold text-white hover:bg-ink"
          >
            Search
          </button>
        </div>
      </form>
      <p className="mt-6">
        <Link href="/" className="font-medium text-accent underline underline-offset-4">
          Start a new search
        </Link>
      </p>
    </main>
  );
}
