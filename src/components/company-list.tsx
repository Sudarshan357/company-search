import Link from "next/link";
import { STATE_CODES, type Company } from "../lib/companies/types";
import { differences, type FactName } from "../lib/differences";
import { countCompanies, formatCapital, formatShortDate } from "../lib/format";
import { CompanyNumber } from "./company-number";
import { CopyNumberButton } from "./copy-number-button";
import { SaveButton } from "./save-button";
import { StatusLabel } from "./status-label";

/** State tile, name, state, status, date, capital, bookmark, arrow. Below this width the facts sit under the name. */
const COLUMNS =
  "xl:grid-cols-[2.625rem_minmax(0,1fr)_9.375rem_11.875rem_8.125rem_8.125rem_3.5rem_1.25rem] xl:gap-x-0";
/** The same, with room for the word Remove instead of the bookmark. */
const COLUMNS_WITH_REMOVE =
  "xl:grid-cols-[2.625rem_minmax(0,1fr)_9.375rem_11.875rem_8.125rem_8.125rem_6.5rem_1.25rem] xl:gap-x-0";

/** Text that differs from the company it is compared with. */
export const differentStyle = "font-semibold underline decoration-accent decoration-2 underline-offset-4";

export interface ListedCompany {
  company: Company;
  /** The old name is why this company is listed. */
  viaOldName: boolean;
  /** Shown when above 1. Leave out where something nearby already says it. */
  sameNameCount?: number;
  /** Which words of the name the typed text stands for. */
  matchedWords?: number[];
}

/** "Udayan Healthcare Limited" with the matched words marked, neighbours as one. */
function MarkedName({ name, matched }: { name: string; matched: number[] }) {
  if (matched.length === 0) return name;
  const runs: { text: string; isMatch: boolean }[] = [];
  for (const [i, word] of name.split(" ").entries()) {
    const isMatch = matched.includes(i);
    const last = runs.at(-1);
    if (last?.isMatch === isMatch) last.text += ` ${word}`;
    else runs.push({ text: word, isMatch });
  }
  return runs.map(({ text, isMatch }, i) => (
    <span key={i}>
      {i > 0 && " "}
      {isMatch ? (
        <mark className="-mx-0.75 rounded-sm bg-pale box-decoration-clone px-0.75 text-inherit">{text}</mark>
      ) : (
        text
      )}
    </span>
  ));
}

interface FactProps {
  label: string;
  /** Shows the label in front of the value until the columns have headings. */
  labelled?: boolean;
  className?: string;
  children: React.ReactNode;
}

function Fact({ label, labelled, className = "", children }: FactProps) {
  return (
    <div className={`min-w-0 xl:row-span-2 xl:self-center ${className}`}>
      {/* A label nobody can see must not end up in what they copy. */}
      <dt className={labelled ? "inline xl:sr-only xl:select-none" : "sr-only select-none"}>{label}</dt>{" "}
      <dd className="inline">{children}</dd>
    </div>
  );
}

/**
 * Marks a fact that differs: a line under text, a ring around a status label. Neither takes any room,
 * so everything stays lined up with the other rows.
 */
function Different({ when, ring, children }: { when: boolean; ring?: boolean; children: React.ReactNode }) {
  if (!when) return children;
  return (
    <mark
      className={`bg-transparent text-inherit ${ring ? "inline-block rounded-full outline-2 outline-offset-2 outline-accent" : differentStyle}`}
    >
      {children}
      <span className="sr-only"> (different)</span>
    </mark>
  );
}

interface RowProps extends ListedCompany {
  compareWith?: Company;
  Heading: "h3" | "h4";
  onRemove?: (company: Company) => void;
}

function CompanyRow({
  company,
  viaOldName,
  sameNameCount = 1,
  matchedWords = [],
  compareWith,
  Heading,
  onRemove,
}: RowProps) {
  const differing = compareWith ? differences(compareWith, company) : new Set<FactName>();
  const isOtherDate = compareWith !== undefined && compareWith.incorporated !== company.incorporated;
  return (
    <li
      className={`group relative grid gap-x-3 min-[20rem]:grid-cols-[2.625rem_minmax(0,1fr)] px-4 py-3.5 hover:bg-hover xl:px-6 xl:py-3 ${onRemove ? COLUMNS_WITH_REMOVE : COLUMNS}`}
    >
      {/* The state is also written out, so this is only for the eye. Very large text needs the room. */}
      <span
        aria-hidden
        className="row-span-2 hidden size-10.5 place-items-center rounded-[0.625rem] bg-tile font-semibold text-on-tile select-none min-[20rem]:grid xl:self-center"
      >
        {STATE_CODES[company.state]}
      </span>
      <div className={`min-w-0 xl:self-end xl:pr-4 xl:pl-3.5 ${onRemove ? "" : "max-xl:pr-9"}`}>
        <Heading className="text-[1.0625rem] leading-6 font-semibold">
          {/* The link covers the whole row, so all of it can be tapped, and shows focus on all of it. */}
          <Link
            href={`/company/${company.companyNumber}`}
            prefetch={false}
            className="underline-offset-4 after:absolute after:inset-0 hover:underline focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:-outline-offset-3 focus-visible:after:outline-accent group-first:after:rounded-t-card group-last:after:rounded-b-card"
          >
            <MarkedName name={company.name} matched={matchedWords} />
          </Link>
        </Heading>
        {company.oldName && (
          <p className={viaOldName ? "mt-1" : "text-muted"}>
            <span
              className={
                viaOldName
                  ? "rounded-[0.3125rem] bg-former box-decoration-clone px-1.75 py-px text-on-former"
                  : ""
              }
            >
              Formerly {company.oldName}
            </span>
          </p>
        )}
        {sameNameCount > 1 && (
          <p className="text-muted">{countCompanies(sameNameCount)} have this exact name</p>
        )}
      </div>
      <dl className="row-start-2 mt-1 flex min-[20rem]:col-start-2 flex-wrap items-center gap-y-1 xl:contents">
        <Fact label="State" className="order-2 xl:col-start-3 xl:row-start-1">
          <Different when={differing.has("state")}>{company.state}</Different>
          <span className="xl:hidden">,&nbsp;</span>
        </Fact>
        <Fact label="Status" className="order-1 basis-full xl:col-start-4 xl:row-start-1">
          <Different ring when={differing.has("status")}>
            <StatusLabel status={company.status} />
          </Different>
        </Fact>
        {/* On a wide screen the year comes with its day and month. */}
        <Fact
          label="registered"
          labelled
          className="order-3 tabular-nums md:basis-3/5 xl:col-start-5 xl:row-start-1"
        >
          <span className="xl:hidden">
            <Different when={differing.has("year")}>{company.incorporated.slice(0, 4)}</Different>
          </span>
          <span className="hidden xl:inline">
            <Different when={isOtherDate}>{formatShortDate(company.incorporated)}</Different>
          </span>
        </Fact>
        <Fact
          label="Company number"
          className="order-4 -mr-3 text-muted md:mr-3 xl:col-start-2 xl:row-span-1! xl:row-start-2 xl:mr-0 xl:self-start! xl:pl-3.5"
        >
          {/* Lifted above the row's link for a mouse, so it can be selected and copied. */}
          <span className="flex flex-wrap items-center">
            <span className="min-w-0 pointer-fine:relative pointer-fine:z-10 pointer-fine:cursor-text">
              <CompanyNumber number={company.companyNumber} />
            </span>
            <CopyNumberButton number={company.companyNumber} />
          </span>
        </Fact>
        <Fact
          label="Paid-up capital"
          labelled
          className="order-5 text-muted tabular-nums xl:col-start-6 xl:row-start-1 xl:text-ink"
        >
          <Different when={differing.has("capital")}>{formatCapital(company.paidUpCapitalInr)}</Different>
        </Fact>
      </dl>
      {/* Both sit above the row's link, so pressing them never opens the company. */}
      {onRemove ? (
        <button
          type="button"
          data-remove
          aria-label={`Remove ${company.name}, ${company.companyNumber}`}
          onClick={() => onRemove(company)}
          className="relative z-10 mt-1 -ml-3 min-h-11 justify-self-start rounded-xl px-3 font-semibold text-accent hover:bg-notice min-[20rem]:col-start-2 xl:col-start-7 xl:row-span-2 xl:row-start-1 xl:m-0 xl:self-center"
        >
          Remove
        </button>
      ) : (
        <SaveButton
          small
          number={company.companyNumber}
          name={company.name}
          className="absolute top-1 right-1 xl:relative xl:inset-auto xl:col-start-7 xl:row-span-2 xl:row-start-1 xl:place-self-center"
        />
      )}
      <svg
        aria-hidden
        viewBox="0 0 8 14"
        className="col-start-8 row-span-2 row-start-1 hidden w-2.25 self-center fill-none stroke-muted stroke-2 xl:block"
      >
        <path d="m1 1 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </li>
  );
}

interface CompanyListProps {
  /** Leave out where a heading nearby already says it. */
  title?: string;
  companies: ListedCompany[];
  /** Highlights the facts that differ from this company. */
  compareWith?: Company;
  /** For suggestions, so they never look like matches. */
  dashed?: boolean;
  headingLevel?: 2 | 3;
  /** Column headings are only needed above the first of several lists. */
  showColumns?: boolean;
  /** Goes inside the frame, under the last company. */
  footer?: React.ReactNode;
  /** For the Saved page: Remove takes the place of the bookmark. */
  onRemove?: (company: Company) => void;
}

export function CompanyList({
  title,
  companies,
  compareWith,
  dashed,
  headingLevel = 2,
  showColumns = true,
  footer,
  onRemove,
}: CompanyListProps) {
  const Title = headingLevel === 2 ? "h2" : "h3";
  return (
    <section className={title ? "mt-5.5" : ""}>
      {title && <Title className="mb-2.5 font-semibold">{title}</Title>}
      <div
        className={`overflow-hidden rounded-card border bg-sheet ${dashed ? "border-dashed border-edge" : "border-line"}`}
      >
        {showColumns && (
          <div
            aria-hidden
            className={`hidden border-b border-line bg-head px-6 py-3 text-muted xl:grid ${onRemove ? COLUMNS_WITH_REMOVE : COLUMNS}`}
          >
            <span className="col-span-2">Company</span>
            {["State", "Status", "Registered", "Paid-up capital"].map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        )}
        <ul className="divide-y divide-line">
          {companies.map((c) => (
            <CompanyRow
              key={c.company.companyNumber}
              {...c}
              compareWith={compareWith}
              Heading={headingLevel === 2 ? "h3" : "h4"}
              onRemove={onRemove}
            />
          ))}
        </ul>
        {footer}
      </div>
    </section>
  );
}
