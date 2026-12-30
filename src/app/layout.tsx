import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Libre_Franklin } from "next/font/google";
import "./globals.css";

const sans = Libre_Franklin({ subsets: ["latin", "latin-ext"], variable: "--font-franklin" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: "400", variable: "--font-plex-mono" });

export const metadata: Metadata = {
  title: "Company search",
  description: "Find an Indian company by name, old name or company number, and tell similar names apart.",
};

export const viewport: Viewport = { themeColor: "#f3f6f7" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
