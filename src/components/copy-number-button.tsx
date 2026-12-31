"use client";

import { announce } from "../lib/announce";
import { COPY_WORDS, useCopy } from "./copy-button";

/** The small button beside a company number in a list. It sits above the link that covers the row. */
export function CopyNumberButton({ number }: { number: string }) {
  const { worked, copy } = useCopy(number);
  const { copied, failed } = COPY_WORDS.number;
  return (
    <>
      <button
        type="button"
        aria-label={`Copy company number ${number}`}
        onClick={async () => announce((await copy()) ? copied : failed)}
        className="relative z-10 -my-1.5 ml-1 inline-grid size-8 shrink-0 place-items-center rounded-[0.625rem] align-middle text-accent after:absolute after:-inset-1.5 hover:bg-notice"
      >
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="size-4.25 fill-none stroke-current stroke-2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {worked ? (
            <path data-tick className="stroke-active" d="m5 13 4 4L19 7" />
          ) : (
            <>
              <rect x="8" y="8" width="12" height="12" rx="2" />
              <path d="M4 16V6a2 2 0 0 1 2-2h10" />
            </>
          )}
        </svg>
      </button>
      {worked === false && <span className="block basis-full font-sans text-ink">{failed}</span>}
    </>
  );
}
