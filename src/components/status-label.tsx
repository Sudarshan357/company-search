import type { Status } from "../lib/companies/types";

const STYLE: Record<Status, string> = {
  Active: "bg-active-tint text-active",
  Amalgamated: "bg-merged-tint text-merged",
  "Under Liquidation": "bg-liquidation-tint text-liquidation",
  "Strike Off": "bg-struck-tint text-struck",
};

/** The word carries the meaning. The colour only helps to spot it. */
export function StatusLabel({ status }: { status: Status }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-[1.25rem] px-3 py-0.75 font-semibold min-[20rem]:whitespace-nowrap ${STYLE[status]}`}
    >
      <span aria-hidden className="size-2 shrink-0 rounded-full bg-current" />
      {status}
    </span>
  );
}
