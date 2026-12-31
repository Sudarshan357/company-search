import localFont from "next/font/local";

/** All in our project, so nothing is asked of another site. See src/fonts/LICENSE.txt. */
export const sans = localFont({
  src: [
    { path: "../fonts/ibm-plex-sans-400.woff2", weight: "400" },
    { path: "../fonts/ibm-plex-sans-600.woff2", weight: "600" },
  ],
  variable: "--font-plex-sans",
});
export const mono = localFont({
  src: "../fonts/ibm-plex-mono-400.woff2",
  weight: "400",
  variable: "--font-plex-mono",
  adjustFontFallback: false,
});
/** Anek Latin, a little narrow and bold. Only for the big titles. */
export const display = localFont({
  src: "../fonts/anek-latin-700.woff2",
  weight: "700",
  variable: "--font-anek",
});
