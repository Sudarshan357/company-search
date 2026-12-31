"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MAX_QUERY_LENGTH } from "../lib/search/limits";

/** A plain form, so it works even before the page's script has loaded. */
export function NotFoundSearch({ isCompany }: { isCompany: boolean }) {
  const lastPart = usePathname().split("/").at(-1) ?? "";
  const typed = isCompany ? lastPart : "";
  return (
    <main className="mx-auto w-full max-w-[79rem] px-4 pt-6 pb-12 md:px-8 md:pt-10">
      <h1 className="text-[1.75rem] leading-tight font-semibold text-balance md:text-[2rem]">
        {isCompany ? "Company not found" : "Page not found"}
      </h1>
      <p className="mt-2 max-w-prose break-words">
        {isCompany ? (
          <>
            No company in the list has the number <span className="font-mono break-all">{typed}</span>. Search
            below to find the closest number, or type the name instead.
          </>
        ) : (
          "This address doesn’t lead anywhere. Search for a company instead."
        )}
      </p>
      <form action="/" role="search" className="mt-6">
        <label htmlFor="q" className="text-muted">
          Company name, old name or company number
        </label>
        <div className="mt-1.5 flex flex-col gap-3 sm:flex-row">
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
            className="h-16 w-full rounded-2xl border-2 border-accent bg-sheet px-4 text-lg"
          />
          <button
            type="submit"
            className="h-16 shrink-0 rounded-xl bg-accent px-8 text-lg font-semibold text-white hover:bg-ink"
          >
            Search
          </button>
        </div>
      </form>
      <p className="mt-3">
        <Link href="/" className="inline-block py-3 font-semibold text-accent underline underline-offset-4">
          Start a new search
        </Link>
      </p>
    </main>
  );
}
