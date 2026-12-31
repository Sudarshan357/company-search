import { runInNewContext } from "node:vm";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { THEME_SCRIPT } from "../src/lib/theme";

/** Runs the script the way a page does, and gives back the theme it set. */
function themeAfter(getItem: () => string | null) {
  const document = { documentElement: { dataset: {} as { theme?: string } } };
  runInNewContext(THEME_SCRIPT, { document, localStorage: { getItem } });
  return document.documentElement.dataset.theme;
}

describe("the theme before anything is drawn", () => {
  it("is light unless dark was chosen", () => {
    expect(themeAfter(() => null)).toBeUndefined();
    expect(themeAfter(() => "light")).toBeUndefined();
    expect(themeAfter(() => "dark")).toBe("dark");
  });

  it("is light when storage is blocked", () => {
    const blocked = () => {
      throw new Error("blocked");
    };
    expect(themeAfter(blocked)).toBeUndefined();
  });
});

it("gives every colour a dark value", () => {
  const css = readFileSync("src/app/globals.css", "utf8");
  const [light = "", dark = ""] = css.split('html[data-theme="dark"] {');
  const names = (text: string) => [...text.matchAll(/(--color-[a-z-]+):/g)].map((m) => m[1]).sort();
  expect(names(dark)).toEqual(names(light));
});
