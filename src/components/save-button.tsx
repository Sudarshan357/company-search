"use client";

import { announce } from "../lib/announce";
import { addSaved, removeSaved } from "../lib/saved";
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
  function toggle() {
    if (isSaved) removeSaved(number);
    else addSaved(number);
    announce(isSaved ? "Removed from saved" : "Saved on this device");
  }
  return (
    <button
      type="button"
      // The name stays the same, and "pressed" says whether it is saved.
      aria-label={small ? `Save ${name}, ${number}` : "Save company"}
      aria-pressed={isSaved}
      onClick={toggle}
      className={
        small
          ? `z-10 grid size-11 place-items-center rounded-xl text-accent hover:bg-notice ${className}`
          : `${buttonStyle} gap-2 ${className}`
      }
    >
      <BookmarkIcon filled={isSaved} />
      {!small && (
        // Both words share one place, so the button never changes size.
        <span className="grid">
          <span className={`col-start-1 row-start-1 ${isSaved ? "invisible" : ""}`}>Save</span>
          <span className={`col-start-1 row-start-1 ${isSaved ? "" : "invisible"}`}>Saved</span>
        </span>
      )}
    </button>
  );
}
