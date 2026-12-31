import type { Status } from "../lib/companies/types";

// Active stays quiet. The rest are filled in, because they are what a reader must not miss.
const STYLE: Record<Status, string> = {
  Active: "text-active",
  Amalgamated: "bg-merged-tint px-2 text-merged",
  "Under Liquidation": "bg-liquidation-tint px-2 text-liquidation",
  "Strike Off": "bg-struck-tint px-2 text-struck",
};

/** A different shape for each, so nobody has to rely on the colour. */
const SHAPE: Record<Status, React.ReactNode> = {
  Active: <circle cx="8" cy="8" r="4.5" fill="currentColor" />,
  Amalgamated: <path d="M2.5 3 8 8.5 13.5 3M8 8.5V14" />,
  "Under Liquidation": <path d="M8 1.5 15 14H1z" fill="currentColor" stroke="none" />,
  "Strike Off": <path d="m3.5 3.5 9 9m0-9-9 9" />,
};

/** `inColumn` lines Active up with the filled labels above and below it. */
export function StatusLabel({ status, inColumn }: { status: Status; inColumn?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm font-semibold min-[20rem]:whitespace-nowrap ${STYLE[status]} ${inColumn ? "xl:px-2" : ""}`}
    >
      <svg
        aria-hidden
        viewBox="0 0 16 16"
        className="size-3.5 shrink-0 fill-none stroke-current stroke-[2.25]"
      >
        {SHAPE[status]}
      </svg>
      {status}
    </span>
  );
}
