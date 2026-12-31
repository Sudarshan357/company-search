"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainButtonStyle } from "./button-style";
import { pageWidth, titleStyle } from "./page-top";
import { MAX_QUERY_LENGTH } from "../lib/search/limits";

/** A plain form, so it works even before the page's script has loaded. */
export function NotFoundSearch({ isCompany }: { isCompany: boolean }) {
  const lastPart = usePathname().split("/").at(-1) ?? "";
  const typed = isCompany ? lastPart : "";
  return (
    <main>
      <div className="glow">
        <div className={`${pageWidth} pt-4 pb-6 md:pt-7 md:pb-8`}>
          <h1 className={`pt-2 text-title ${titleStyle}`}>
            {isCompany ? "Company not found" : "Page not found"}
          </h1>
          <p className="mt-2 max-w-prose text-soft break-words">
            {isCompany ? (
              <>
                No company in the list has the number <span className="font-mono break-all">{typed}</span>.
                Search below to find the closest number, or type the name instead.
              </>
            ) : (
              "This address doesn’t lead anywhere. Search for a company instead."
            )}
          </p>
          <form action="/" role="search" className="mt-6">
            <label htmlFor="q" className="text-soft">
              Company name, old name or company number
            </label>
            <div className="glass mt-2 flex h-16 items-center rounded-2xl pr-1.75 has-[#q:focus-visible]:outline-3 has-[#q:focus-visible]:outline-offset-2 has-[#q:focus-visible]:outline-accent md:h-18 md:pr-2">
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
                className="h-full min-w-0 flex-1 rounded-2xl bg-transparent px-4 text-lg focus-visible:outline-none md:px-5 md:text-[1.1875rem]"
              />
              <button type="submit" className={`shrink-0 md:min-h-14 md:px-6 ${mainButtonStyle}`}>
                Search
              </button>
            </div>
          </form>
          <p className="mt-3">
            <Link
              href="/"
              className="inline-block py-3 font-semibold text-accent underline underline-offset-4"
            >
              Start a new search
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
