import type { Metadata } from "next";
import Link from "next/link";
import { DarkModeButton } from "../components/dark-mode-button";
import { SavedTheme } from "../components/saved-theme";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const sans = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600"],
  variable: "--font-plex-sans",
});
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: "400", variable: "--font-plex-mono" });

export const metadata: Metadata = {
  title: "Company search",
  description: "Find an Indian company by name, old name or company number, and tell similar names apart.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col">
        <SavedTheme />
        <header className="border-b border-line bg-sheet">
          <div className="mx-auto w-full max-w-[79rem] flex flex-wrap items-center justify-between gap-x-3 px-4 py-2.5 md:px-8">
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
              <Link
                href="/companies"
                prefetch={false}
                className="inline-flex min-h-12 items-center font-semibold text-accent underline-offset-4 hover:underline"
              >
                Browse all
              </Link>
              <DarkModeButton />
            </div>
          </div>
        </header>
        <div className="flex-1">{children}</div>
        <footer className="border-t border-line">
          <p className="mx-auto w-full max-w-[79rem] px-4 py-5 text-muted md:px-8">
            A take-home project for FileSure. Not an official FileSure site. All companies are made up.
          </p>
        </footer>
      </body>
    </html>
  );
}
