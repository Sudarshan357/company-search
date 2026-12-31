"use client";

import { useState } from "react";
import { announce } from "../lib/announce";
import { addSaved, removeSaved, SAVE_FAILED } from "../lib/saved";
import { buttonStyle } from "./button-style";
import { useSaved } from "./use-saved";

export function BookmarkIcon({ filled, className = "size-5" }: { filled?: boolean; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={`shrink-0 stroke-current stroke-2 ${filled ? "fill-current" : "fill-none"} ${className}`}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 4h12v16l-6-4.5L6 20z" />
    </svg>
  );
}

interface SaveButtonProps {
  number: string;
  name: string;
  /** Only the icon, for a row in a list. It sits above the link that covers the row. */
  small?: boolean;
  className?: string;
}

export function SaveButton({ number, name, small, className = "" }: SaveButtonProps) {
  const isSaved = useSaved()?.includes(number) ?? false;
  /** What the last press here did. Null until then, so nothing moves when the page opens. */
  const [last, setLast] = useState<"saved" | "removed" | "failed" | null>(null);

  function toggle() {
    const worked = isSaved ? removeSaved(number) : addSaved(number);
    setLast(!worked ? "failed" : isSaved ? "removed" : "saved");
    announce(!worked ? SAVE_FAILED : isSaved ? `Removed ${name}` : `Saved ${name}`);
  }

  // All the movement is in bookmark.css.
  const icon = (
    <span className="bookmark">
      <BookmarkIcon />
      <span className="bookmark-fill">
        <BookmarkIcon filled />
      </span>
    </span>
  );
  // The name stays the same, and "pressed" says whether it is saved.
  const state = { type: "button", "aria-pressed": isSaved, "data-last": last, onClick: toggle } as const;

  if (small) {
    return (
      <>
        <button
          {...state}
          aria-label={`Save ${name}, ${number}`}
          className={`z-10 grid size-11 place-items-center rounded-xl text-accent hover:bg-notice ${className}`}
        >
          {icon}
        </button>
        {/* Beside the status on a phone, where there is always room, and under the icon in a wide row. */}
        {(last === "saved" || last === "removed") && (
          <span
            key={last}
            aria-hidden
            data-saved-label
            className="saved-label z-10 row-start-2 mt-1 self-start justify-self-end text-sm leading-7 font-semibold text-accent min-[20rem]:col-start-2 xl:col-start-7 xl:row-span-2 xl:row-start-1 xl:mt-0 xl:translate-y-5.5 xl:self-center xl:justify-self-center xl:leading-none"
          >
            {last === "saved" ? "Saved" : "Removed"}
          </span>
        )}
        {last === "failed" && (
          <p className="row-start-3 mt-1 min-[20rem]:col-start-2 xl:col-end-9 xl:pl-3.5">{SAVE_FAILED}</p>
        )}
      </>
    );
  }
  return (
    <>
      <button {...state} aria-label="Save company" className={`${buttonStyle} gap-2 ${className}`}>
        {icon}
        {/* Both words share one place, so the button never changes size. */}
        <span className="grid">
          <span className={`col-start-1 row-start-1 ${isSaved ? "invisible" : ""}`}>Save</span>
          <span className={`col-start-1 row-start-1 ${isSaved ? "" : "invisible"}`}>Saved</span>
        </span>
      </button>
      {last === "failed" && <p className="order-last w-full">{SAVE_FAILED}</p>}
    </>
  );
}
