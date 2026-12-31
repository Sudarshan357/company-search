import type { Metadata } from "next";
import Link from "next/link";
import { DarkModeButton } from "../components/dark-mode-button";
import { ANNOUNCER_ID } from "../lib/announce";
import { SearchHelp, SearchHelpButton } from "../components/search-help";
import { SavedLink } from "../components/saved-link";
import { SavedTheme } from "../components/saved-theme";
import { pageWidth } from "../components/page-top";
import { display, mono, sans } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Company search",
  description: "Find an Indian company by name, old name or company number, and tell similar names apart.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      className={`${sans.variable} ${mono.variable} ${display.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-dvh flex-col">
        <SavedTheme />
        <header className="border-b border-line bg-sheet">
          <div className={`${pageWidth} flex min-h-17 flex-wrap items-center justify-between gap-x-3 py-2`}>
            {/* A full page load on purpose: it always gives a fresh, empty search. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              className="inline-flex min-h-12 items-center gap-2.5 text-lg font-semibold min-[24rem]:text-xl"
            >
              <span className="grid size-8.5 shrink-0 place-items-center rounded-[0.5625rem] bg-accent">
                <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-none stroke-on-accent stroke-2">
                  <circle cx="10" cy="10" r="6.5" />
                  <path d="m15 15 6 6" strokeLinecap="round" />
                </svg>
              </span>
              Company search
            </a>
            <div className="flex items-center gap-3 min-[24rem]:gap-4.5">
              <SearchHelpButton className="hidden md:inline-flex" />
              <Link
                href="/companies"
                prefetch={false}
                className="hidden min-h-12 items-center font-semibold text-accent underline-offset-4 hover:underline md:inline-flex"
              >
                Browse all
              </Link>
              <SavedLink />
              <DarkModeButton />
            </div>
          </div>
        </header>
        <div className="flex-1">{children}</div>
        <footer className="border-t border-line">
          <div className={`${pageWidth} py-2.5 text-muted md:py-4.5`}>
            {/* On a phone the top has no room for these. */}
            <nav aria-label="More" className="flex flex-wrap gap-x-6 md:hidden">
              <SearchHelpButton className="inline-flex" />
              <Link
                href="/companies"
                prefetch={false}
                className="inline-flex min-h-12 items-center font-semibold text-accent underline-offset-4 hover:underline"
              >
                Browse all
              </Link>
            </nav>
            <p className="max-md:py-2">
              A take-home project for FileSure. Not an official FileSure site. All companies are made up.
            </p>
          </div>
        </footer>
        <SearchHelp />
        <p id={ANNOUNCER_ID} role="status" className="sr-only" />
      </body>
    </html>
  );
}
