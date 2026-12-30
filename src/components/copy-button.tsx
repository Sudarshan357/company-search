"use client";

import { useEffect, useState } from "react";
import { buttonStyle } from "./button-style";

async function copy(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // No clipboard API outside https, or permission was refused. Try the old way.
    const area = document.createElement("textarea");
    area.value = text;
    area.readOnly = true;
    area.style.cssText = "position:fixed;top:0;opacity:0";
    document.body.append(area);
    area.select();
    const copied = document.execCommand("copy");
    area.remove();
    return copied;
  }
}

/** Copies `text`, or this page's address when no text is given. */
export function CopyButton({ text, label, done }: { text?: string; label: string; done: string }) {
  const [result, setResult] = useState<"copied" | "failed" | null>(null);

  useEffect(() => {
    if (!result) return;
    const timer = setTimeout(() => setResult(null), 3000);
    return () => clearTimeout(timer);
  }, [result]);

  return (
    <button
      type="button"
      className={buttonStyle}
      onClick={async () => {
        const value = text ?? window.location.origin + window.location.pathname;
        setResult((await copy(value)) ? "copied" : "failed");
      }}
    >
      <span aria-live="polite">
        {result === "copied" ? done : result === "failed" ? "Couldn’t copy" : label}
      </span>
    </button>
  );
}
