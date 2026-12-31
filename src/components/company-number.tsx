import { Fragment } from "react";

/** U24354 DL 2019 PTC 133291: industry, state, year, type of company, registration. */
export const numberParts = (number: string) => [
  number.slice(0, 6),
  number.slice(6, 8),
  number.slice(8, 12),
  number.slice(12, 15),
  number.slice(15),
];

/**
 * A company number with small gaps between its parts, so two can be compared.
 * The gaps are margins, not spaces: it copies as one number. Screen readers get
 * the whole number instead of five pieces, and that copy cannot be selected.
 */
export function CompanyNumber({ number }: { number: string }) {
  return (
    <span className="relative font-mono">
      <span className="sr-only select-none">{number}</span>
      {/* One click selects all of it, ready to copy. */}
      <span aria-hidden className="select-all">
        {numberParts(number).map((part, i) => (
          <Fragment key={i}>
            <span className={i < 4 ? "mr-[0.4em] max-[24rem]:mr-[0.2em]" : undefined}>{part}</span>
            {/* With very large text it wraps between parts, never inside one. */}
            <wbr />
          </Fragment>
        ))}
      </span>
    </span>
  );
}
