import Link from "next/link";
import type { Company } from "../lib/companies/types";
import { differences, type FactName } from "../lib/differences";
import { countCompanies, formatCapital } from "../lib/format";
import { CompanyNumber } from "./company-number";
import { StatusLabel } from "./status-label";

/** Name, status, state, year, number, capital. Below this width the facts sit under the name. */
const COLUMNS =
  "xl:grid xl:grid-cols-[minmax(0,1fr)_10.5rem_7rem_3rem_14.5rem_7rem] xl:items-baseline xl:gap-x-4";

export interface ListedCompany {
  company: Company;
  /** The old name is why this company is listed. */
  viaOldName: boolean;
  /** Shown when above 1. Leave out where something nearby already says it. */
  sameNameCount?: number;
}

interface FactProps {
  label: string;
  /** Shows the label in front of the value until the columns have headings. */
  labelled?: boolean;
  differs?: boolean;
  className?: string;
  children: React.ReactNode;
}

function Fact({ label, labelled, differs, className = "", children }: FactProps) {
  return (
    <div className={`min-w-0 ${className}`}>
      {/* A label nobody can see must not end up in what they copy. */}
      <dt className={labelled ? "inline text-muted xl:sr-only xl:select-none" : "sr-only select-none"}>
        {label}
      </dt>{" "}
      <dd className="inline">
        {differs ? (
          <mark
            className={`inline-block rounded-sm bg-differs px-1 text-inherit ${labelled ? "xl:-mx-1" : "-mx-1"}`}
          >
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
    <li className={`group relative px-4 py-3.5 hover:bg-hover md:px-5 ${COLUMNS}`}>
      <div className="min-w-0">
        <Heading className="text-lg leading-6 font-semibold text-balance">
          {/* The link covers the whole row, so all of it can be tapped, and shows focus on all of it. */}
          <Link
            href={`/company/${company.companyNumber}`}
            prefetch={false}
            className="text-accent underline-offset-4 after:absolute after:inset-0 hover:underline focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:-outline-offset-3 focus-visible:after:outline-accent group-first:after:rounded-t-xl group-last:after:rounded-b-xl"
          >
            {company.name}
          </Link>
        </Heading>
        {company.oldName && (
          <p className={viaOldName ? "mt-1" : "text-muted"}>
            <span className={viaOldName ? "rounded-sm bg-former box-decoration-clone px-1.5 py-0.5" : ""}>
              Formerly {company.oldName}
            </span>
          </p>
        )}
        {sameNameCount > 1 && (
          <p className="text-muted">{countCompanies(sameNameCount)} have this exact name</p>
        )}
      </div>
      <dl className="mt-1.5 grid gap-x-3 gap-y-0.5 min-[20rem]:grid-cols-[8.5rem_minmax(0,1fr)] md:grid-cols-[11rem_9rem_minmax(0,1fr)] xl:contents">
        <Fact
          label="Status"
          differs={differing.has("status")}
          className="min-[20rem]:col-span-2 md:col-span-1"
        >
          <StatusLabel status={company.status} inColumn />
        </Fact>
        <Fact label="State" differs={differing.has("state")}>
          {company.state}
        </Fact>
        <Fact label="Registered" labelled differs={differing.has("year")}>
          <span className="tabular-nums">{company.incorporated.slice(0, 4)}</span>
        </Fact>
        <Fact label="Company number" className="min-[20rem]:col-span-2 xl:col-span-1">
          {/* Lifted above the row's link for a mouse, so it can be selected and copied. */}
          <span className="pointer-fine:relative pointer-fine:z-10 pointer-fine:cursor-text">
            <CompanyNumber number={company.companyNumber} />
          </span>
        </Fact>
        <Fact
          label="Paid-up capital"
          labelled
          differs={differing.has("capital")}
          className="text-muted min-[20rem]:col-span-2 md:col-span-1"
        >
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
  /** Column headings are only needed above the first of several lists. */
  showColumns?: boolean;
}

export function CompanyList({
  title,
  companies,
  compareWith,
  dashed,
  headingLevel = 2,
  showColumns = true,
}: CompanyListProps) {
  const Title = headingLevel === 2 ? "h2" : "h3";
  return (
    <section className="mt-6">
      <div className={`pb-2 text-muted md:px-5 ${COLUMNS}`}>
        <Title className="font-semibold text-ink">{title}</Title>
        {showColumns &&
          ["Status", "State", "Year", "Company number", "Capital"].map((c) => (
            <span key={c} aria-hidden className={`hidden xl:block ${c === "Status" ? "xl:pl-2" : ""}`}>
              {c}
            </span>
          ))}
      </div>
      <ul
        className={`divide-y divide-line overflow-hidden rounded-xl border bg-sheet ${dashed ? "border-dashed border-edge" : "border-line"}`}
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
