import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Libre_Franklin } from "next/font/google";
import { getStats } from "../lib/companies/service";
import "./globals.css";

const sans = Libre_Franklin({ subsets: ["latin", "latin-ext"], variable: "--font-franklin" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: "400", variable: "--font-plex-mono" });

export const metadata: Metadata = {
  title: "Company search",
  description: "Find an Indian company by name, old name or company number, and tell similar names apart.",
};

export const viewport: Viewport = { themeColor: "#0c3b50" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { companies, states } = getStats();
  return (
    <html lang="en-IN" className={`${sans.variable} ${mono.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <header className="on-band bg-band text-white">
          <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-x-4 px-4 py-2 md:px-8">
            {/* A full page load on purpose: it always gives a fresh, empty search. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" className="inline-flex min-h-11 items-center gap-2 text-lg font-bold tracking-tight">
              <svg aria-hidden viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-[2.5]">
                <circle cx="10" cy="10" r="6.5" />
                <path d="m15 15 6 6" strokeLinecap="round" />
              </svg>
              Company search
            </a>
            <p className="text-sm text-band-text">
              {companies} companies, {states.length} states
            </p>
          </div>
        </header>
        <div className="flex-1">{children}</div>
        <footer className="border-t border-line">
          <p className="mx-auto w-full max-w-5xl px-4 py-5 text-sm text-muted md:px-8">
            A demonstration. Every company in this list is made up.
          </p>
        </footer>
      </body>
    </html>
  );
}
