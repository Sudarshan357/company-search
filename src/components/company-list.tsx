import Link from "next/link";
import type { Company } from "../lib/companies/types";
import { differences, type FactName } from "../lib/differences";
import { countCompanies, formatCapital } from "../lib/format";
import { StatusLabel } from "./status-label";

const COLUMNS = "md:grid md:grid-cols-[minmax(0,1fr)_8.5rem_6rem_10rem_7rem] md:gap-x-5";

export interface ListedCompany {
  company: Company;
  /** The old name is why this company is listed. */
  viaOldName: boolean;
  /** Shown when above 1. Leave out where something nearby already says it. */
  sameNameCount?: number;
}

function Fact({ label, differs, children }: { label: string; differs: boolean; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-sm text-muted md:sr-only">{label}</dt>
      <dd>
        {differs ? (
          <mark className="-mx-1.5 inline-block rounded-sm bg-differs px-1.5 font-medium text-ink">
            {children}
            <span className="sr-only"> (different)</span>
          </mark>
        ) : (
          children
        )}
      </dd>
    </div>
  );
}

interface RowProps extends ListedCompany {
  compareWith?: Company;
  Heading: "h3" | "h4";
}

function CompanyRow({ company, viaOldName, sameNameCount = 1, compareWith, Heading }: RowProps) {
  const differing = compareWith ? differences(compareWith, company) : new Set<FactName>();
  return (
    <li className={`relative px-4 py-4 hover:bg-hover md:px-5 ${COLUMNS}`}>
      <div className="min-w-0">
        <Heading className="text-lg leading-snug font-semibold text-balance">
          {/* The link covers the whole row, so all of it can be tapped. */}
          <Link
            href={`/company/${company.companyNumber}`}
            prefetch={false}
            className="text-accent underline-offset-4 after:absolute after:inset-0 hover:underline"
          >
            {company.name}
          </Link>
        </Heading>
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
        {sameNameCount > 1 && (
          <p className="mt-1 text-sm text-muted">{countCompanies(sameNameCount)} have this exact name</p>
        )}
      </div>
      <dl className="mt-3 grid grid-cols-[1.25fr_1fr] gap-x-3 gap-y-2.5 md:mt-0.5 md:contents">
        <Fact label="State" differs={differing.has("state")}>
          {company.state}
        </Fact>
        <Fact label="Incorporated" differs={differing.has("year")}>
          <span className="tabular-nums">{company.incorporated.slice(0, 4)}</span>
        </Fact>
        <Fact label="Status" differs={differing.has("status")}>
          <StatusLabel status={company.status} />
        </Fact>
        <Fact label="Paid-up capital" differs={differing.has("capital")}>
          <span className="tabular-nums">{formatCapital(company.paidUpCapitalInr)}</span>
        </Fact>
      </dl>
    </li>
  );
}

interface CompanyListProps {
  title: string;
  companies: ListedCompany[];
  /** Highlights the facts that differ from this company. */
  compareWith?: Company;
  /** For suggestions, so they never look like matches. */
  dashed?: boolean;
  headingLevel?: 2 | 3;
}

export function CompanyList({ title, companies, compareWith, dashed, headingLevel = 2 }: CompanyListProps) {
  const Title = headingLevel === 2 ? "h2" : "h3";
  return (
    <section className="mt-6">
      <div className={`pb-2 text-sm text-muted md:px-5 ${COLUMNS}`}>
        <Title className="font-semibold text-ink">{title}</Title>
        {["State", "Incorporated", "Status", "Paid-up capital"].map((c) => (
          <span key={c} aria-hidden className="hidden md:block">
            {c}
          </span>
        ))}
      </div>
      <ul
        className={`divide-y divide-line overflow-hidden rounded-lg border bg-sheet ${dashed ? "border-dashed border-edge" : "border-line"}`}
      >
        {companies.map((c) => (
          <CompanyRow
            key={c.company.companyNumber}
            {...c}
            compareWith={compareWith}
            Heading={headingLevel === 2 ? "h3" : "h4"}
          />
        ))}
      </ul>
    </section>
  );
}
