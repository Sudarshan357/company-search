import type { Company, Status } from "../lib/companies/types";
import { countCompanies, formatCapital } from "../lib/format";

const STATUS_STYLE: Record<Status, string> = {
  Active: "bg-active",
  Amalgamated: "bg-merged",
  "Strike Off": "bg-struck",
  "Under Liquidation": "bg-liquidation",
};

const COLUMNS = "md:grid md:grid-cols-[minmax(0,1fr)_8.5rem_6rem_10rem_7rem] md:gap-x-5";

export interface ListedCompany {
  company: Company;
  sameNameCount: number;
  /** The old name is why this company is listed. */
  viaOldName: boolean;
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-sm text-muted md:sr-only">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function CompanyRow({ company, sameNameCount, viaOldName, showTwins }: ListedCompany & { showTwins: boolean }) {
  return (
    <li className={`px-4 py-4 md:px-5 ${COLUMNS}`}>
      <div className="min-w-0">
        <h3 className="text-lg leading-snug font-semibold text-balance">{company.name}</h3>
        {company.oldName && (
          <p className={viaOldName ? "mt-1" : "mt-0.5 text-muted"}>
            <span className={viaOldName ? "rounded-sm bg-former box-decoration-clone px-1.5 py-0.5 font-medium" : ""}>
              Formerly {company.oldName}
            </span>
          </p>
        )}
        <p className="mt-1 font-mono text-[0.9375rem] break-all">
          <span className="sr-only">Company number </span>
          {company.companyNumber}
        </p>
        {showTwins && sameNameCount > 1 && (
          <p className="mt-1 text-sm text-muted">{countCompanies(sameNameCount)} have this exact name</p>
        )}
      </div>
      <dl className="mt-3 grid grid-cols-[1.25fr_1fr] gap-x-3 gap-y-2.5 md:mt-0.5 md:contents">
        <Fact label="State">{company.state}</Fact>
        <Fact label="Incorporated">
          <span className="tabular-nums">{company.incorporated.slice(0, 4)}</span>
        </Fact>
        <Fact label="Status">
          <span className="inline-flex items-center gap-2">
            <span aria-hidden className={`size-2 shrink-0 rounded-full ${STATUS_STYLE[company.status]}`} />
            {company.status}
          </span>
        </Fact>
        <Fact label="Paid-up capital">
          <span className="tabular-nums">{formatCapital(company.paidUpCapitalInr)}</span>
        </Fact>
      </dl>
    </li>
  );
}

export function CompanyList({
  title,
  companies,
  showTwins,
  dashed = false,
}: {
  title: string;
  companies: ListedCompany[];
  showTwins: boolean;
  /** For suggestions, so they never look like matches. */
  dashed?: boolean;
}) {
  return (
    <section className="mt-6">
      <div className={`pb-2 text-sm text-muted md:px-5 ${COLUMNS}`}>
        <h2 className="font-semibold text-ink">{title}</h2>
        {["State", "Incorporated", "Status", "Paid-up capital"].map((c) => (
          <span key={c} aria-hidden className="hidden md:block">
            {c}
          </span>
        ))}
      </div>
      <ul
        className={`divide-y divide-line rounded-lg border bg-sheet ${dashed ? "border-dashed border-edge" : "border-line"}`}
      >
        {companies.map((c) => (
          <CompanyRow key={c.company.companyNumber} {...c} showTwins={showTwins} />
        ))}
      </ul>
    </section>
  );
}
