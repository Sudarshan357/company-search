"use client";

import type { MouseEvent } from "react";
import { mainButtonStyle } from "./button-style";

const ID = "search-help";

/** Every sentence is checked against the real search in tests/search-help.test.ts. */
export const STEPS = [
  ["Type what you know.", "A name, an old name, part of a name or a company number."],
  [
    "We look for a real match first.",
    "Exact names come first. When two match equally well, the current name comes before the old one. Old names are marked Formerly.",
  ],
  [
    "If nothing matches, we check for mistakes.",
    "We correct spelling and missing spaces, and tell you when we do.",
  ],
  [
    "Check before you pick.",
    "Different companies can share a name. Compare the state, year and company number.",
  ],
] as const;
export const TIP = "Add a state or year to see those companies first, like Yashodeep Agro 1985.";

export function SearchHelpButton({ className }: { className: string }) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => (document.getElementById(ID) as HTMLDialogElement).showModal()}
      className={`min-h-12 items-center gap-2 font-semibold text-accent underline-offset-4 hover:underline ${className}`}
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="size-4.75 fill-none stroke-current stroke-2 max-md:hidden"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M9 10a3 3 0 1 1 4 3c-1 0-1 1-1 2M12 18v0" />
      </svg>
      Search help
    </button>
  );
}

/** Once in the layout. The browser handles Esc, and gives the focus back to the button. */
export function SearchHelp() {
  // The words are in a box inside, so only a press outside lands on the dialog itself.
  const closeFromOutside = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) e.currentTarget.close();
  };
  return (
    <dialog
      id={ID}
      aria-labelledby={`${ID}-title`}
      onClick={closeFromOutside}
      className="m-auto w-[min(35rem,calc(100vw-2rem))] overscroll-contain rounded-[1.25rem] bg-page text-ink backdrop:bg-backdrop"
    >
      <div className="p-5 md:p-8">
        <h2 id={`${ID}-title`} className="mb-4 text-2xl font-semibold md:text-[1.625rem]">
          How search works
        </h2>
        <ol className="mb-4 list-decimal space-y-3 pl-5.5">
          {STEPS.map(([start, rest]) => (
            <li key={start}>
              <strong className="font-semibold">{start}</strong> {rest}
            </li>
          ))}
        </ol>
        <p className="mb-5 rounded-xl bg-notice px-4 py-3">{TIP}</p>
        <form method="dialog">
          <button type="submit" className={mainButtonStyle}>
            Close
          </button>
        </form>
      </div>
    </dialog>
  );
}
