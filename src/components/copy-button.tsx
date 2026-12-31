"use client";

import { useEffect, useState } from "react";
import { copyText } from "../lib/copy";
import { buttonStyle } from "./button-style";

export const COPY_WORDS = {
  number: {
    label: "Copy number",
    copied: "Company number copied",
    failed: "Couldn’t copy. Select the number and copy it yourself.",
  },
  link: {
    label: "Copy link",
    copied: "Link copied",
    failed: "Couldn’t copy. Copy the link from the address bar.",
  },
};
const COPIED_MS = 2000;

interface ViewProps {
  what: keyof typeof COPY_WORDS;
  /** Null until it is pressed, and again a while after it worked. */
  worked: boolean | null;
  onCopy?: () => void;
}

/** What the button looks like and says. Goes in a wrapping flex row, so a failure gets its own line. */
export function CopyButtonView({ what, worked, onCopy }: ViewProps) {
  const { label, copied, failed } = COPY_WORDS[what];
  return (
    <>
      {/* The name stays the same, so screen readers hear only the message below. */}
      <button type="button" aria-label={label} onClick={onCopy} className={buttonStyle}>
        {/* Both texts share one place, so the button is always as wide as the wider one. */}
        <span className="grid place-items-center">
          <span className={`col-start-1 row-start-1 ${worked ? "invisible" : ""}`}>{label}</span>
          <span
            className={`col-start-1 row-start-1 inline-flex items-center gap-1.5 ${worked ? "" : "invisible"}`}
          >
            <svg
              aria-hidden
              viewBox="0 0 16 16"
              className={`size-4 fill-none stroke-current stroke-2 motion-safe:transition-transform ${worked ? "" : "scale-50"}`}
            >
              <path d="m2.5 8.5 3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Copied
          </span>
        </span>
      </button>
      <p role="status" className={worked === false ? "order-last w-full" : "sr-only"}>
        {worked === null ? "" : worked ? copied : failed}
      </p>
    </>
  );
}

/** Copies `text`, or this page's address when no text is given. */
export function useCopy(text?: string) {
  // An object, so that pressing again starts the two seconds again.
  const [result, setResult] = useState<{ worked: boolean } | null>(null);

  useEffect(() => {
    // A failure stays, because it says what to do instead.
    if (!result?.worked) return;
    const timer = setTimeout(() => setResult(null), COPIED_MS);
    return () => clearTimeout(timer);
  }, [result]);

  async function copy(): Promise<boolean> {
    if (!result?.worked) setResult(null); // So a second failure is read out again.
    const worked = await copyText(text ?? window.location.origin + window.location.pathname);
    setResult({ worked });
    return worked;
  }
  return { worked: result && result.worked, copy };
}

export function CopyButton({ what, text }: { what: ViewProps["what"]; text?: string }) {
  const { worked, copy } = useCopy(text);
  return <CopyButtonView what={what} worked={worked} onCopy={copy} />;
}
