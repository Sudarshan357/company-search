import { useId } from "react";

interface FilterProps {
  label: string;
  all: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  className: string;
}

/** Its own box on a phone, and a part of the search box on a wider screen. */
export function Filter({ label, all, options, value, onChange, className }: FilterProps) {
  const id = useId();
  return (
    <div
      className={`relative min-w-0 md:flex-none md:before:absolute md:before:inset-y-1.5 md:before:left-0 md:before:w-px md:before:bg-line ${className}`}
    >
      {/* "All states" and "Kerala" already say what this is to anyone who can see it. */}
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`h-12 w-full appearance-none rounded-xl border border-pale pr-[calc(16px+0.625rem)] pl-3 text-ellipsis text-ink md:field-sizing-content md:border-0 md:pr-9 md:pl-3.75 ${value ? "bg-pale font-semibold" : "bg-sheet md:bg-transparent"}`}
      >
        <option value="">{all}</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      {/* The browser's own arrow cannot be moved away from the edge. */}
      <svg
        data-arrow
        aria-hidden
        viewBox="0 0 10 6"
        className="pointer-events-none absolute top-1/2 right-[16px] w-2.5 -translate-y-1/2 fill-none stroke-ink stroke-2"
      >
        <path d="m1 1 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
