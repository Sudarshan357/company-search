"use client";

import { useServerInsertedHTML } from "next/navigation";
import { useRef } from "react";
import { THEME_SCRIPT } from "../lib/theme";

/**
 * Puts the theme script in the head of every page. It isn't written in the layout, because Next
 * sends an unknown company number's page almost empty, without the layout, and draws it later.
 * The style keeps that empty moment dark too, before the page's own styles arrive.
 */
export function SavedTheme() {
  const inserted = useRef(false);
  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    return (
      <>
        <style>{"html[data-theme=dark]{color-scheme:dark}"}</style>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </>
    );
  });
  return null;
}
