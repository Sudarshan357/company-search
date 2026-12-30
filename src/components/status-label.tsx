import type { Status } from "../lib/companies/types";

const DOT: Record<Status, string> = {
  Active: "bg-active",
  Amalgamated: "bg-merged",
  "Strike Off": "bg-struck",
  "Under Liquidation": "bg-liquidation",
};

export function StatusLabel({ status }: { status: Status }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span aria-hidden className={`size-2 shrink-0 rounded-full ${DOT[status]}`} />
      {status}
    </span>
  );
}
