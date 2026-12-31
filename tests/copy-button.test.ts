import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CopyButtonView } from "../src/components/copy-button";
import { copyText } from "../src/lib/copy";

afterEach(() => vi.unstubAllGlobals());

/** A browser where the clipboard API and the old way each work or do not. */
function browser({ api, oldWay }: { api: boolean; oldWay: boolean | "throws" }) {
  const area = { value: "", style: {}, select: vi.fn(), remove: vi.fn() };
  const button = { focus: vi.fn() };
  const writeText = vi.fn(async () => {
    if (!api) throw new Error("refused");
  });
  const execCommand = vi.fn(() => {
    if (oldWay === "throws") throw new Error("not supported");
    return oldWay;
  });
  vi.stubGlobal("navigator", { clipboard: { writeText } });
  vi.stubGlobal("document", {
    activeElement: button,
    createElement: () => area,
    body: { append: vi.fn() },
    execCommand,
  });
  return { area, button, writeText, execCommand };
}

describe("copying", () => {
  it("copies the text", async () => {
    const { writeText, execCommand } = browser({ api: true, oldWay: true });
    expect(await copyText("U24354DL2019PTC133291")).toBe(true);
    expect(writeText).toHaveBeenCalledWith("U24354DL2019PTC133291");
    expect(execCommand).not.toHaveBeenCalled();
  });

  it("uses the old way when the clipboard is refused, and gives the focus back", async () => {
    const { area, button } = browser({ api: false, oldWay: true });
    expect(await copyText("text")).toBe(true);
    expect(area.value).toBe("text");
    expect(area.remove).toHaveBeenCalled();
    expect(button.focus).toHaveBeenCalled();
  });

  it.each([false, "throws"] as const)("says so when both ways fail (%s)", async (oldWay) => {
    const { area } = browser({ api: false, oldWay });
    expect(await copyText("text")).toBe(false);
    expect(area.remove).toHaveBeenCalled();
  });
});

describe("the copy buttons", () => {
  const html = (what: "number" | "link", worked: boolean | null) =>
    renderToStaticMarkup(createElement(CopyButtonView, { what, worked }));
  const status = (markup: string) => /<p role="status"[^>]*>(.*?)<\/p>/.exec(markup)?.[1];
  /** The tick and "Copied" are always there to hold the width, so check whether they are hidden. */
  const showsTick = (markup: string) => !/class="[^"]*\binvisible\b[^"]*"><svg/.test(markup);

  it.each([
    ["number", "Copy number", "Company number copied"],
    ["link", "Copy link", "Link copied"],
  ] as const)("%s: shows a tick and says it was copied", (what, label, message) => {
    const markup = html(what, true);
    expect(showsTick(markup)).toBe(true);
    expect(status(markup)).toBe(message);
    expect(markup).toContain(`aria-label="${label}"`);
  });

  it.each([
    ["number", "Couldn’t copy. Select the number and copy it yourself."],
    ["link", "Couldn’t copy. Copy the link from the address bar."],
  ] as const)("%s: a failure says what to do and never shows a tick", (what, message) => {
    const markup = html(what, false);
    expect(showsTick(markup)).toBe(false);
    expect(status(markup)).toBe(message);
    expect(markup).not.toContain("sr-only");
  });

  it("shows no tick and says nothing before it is pressed", () => {
    expect(showsTick(html("number", null))).toBe(false);
    expect(status(html("number", null))).toBe("");
  });
});
