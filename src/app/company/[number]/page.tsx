import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackToSearch } from "../../../components/back-to-search";
import { CompanyList } from "../../../components/company-list";
import { CompanyNumber } from "../../../components/company-number";
import { CopyButton } from "../../../components/copy-button";
import { PageTop, titleStyle } from "../../../components/page-top";
import { StatusLabel } from "../../../components/status-label";
import { getAllCompanies, getCompany, getRelated } from "../../../lib/companies/service";
import { STATE_CODES, type Company, type Status } from "../../../lib/companies/types";
import { formatCapital, formatDate, formatRupees } from "../../../lib/format";

/** What a status means, for people who don't meet these words every day. */
const STATUS_MEANING: Record<Status, string | null> = {
  Active: null,
  Amalgamated: "This company has merged into another company.",
  "Strike Off": "This company has been removed from the register.",
  "Under Liquidation": "This company is being closed and its assets sold to pay its debts.",
};

interface Props {
  params: Promise<{ number: string }>;
}

/** Every company page is built ahead of time. */
export const generateStaticParams = () => getAllCompanies().map((c) => ({ number: c.companyNumber }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const company = getCompany((await params).number);
  if (!company) return { title: "Company not found" };
  return {
    title: `${company.name}, ${company.state}`,
    description: `${company.companyNumber}. ${company.status}. Incorporated ${formatDate(company.incorporated)} in ${company.state}.`,
  };
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="px-4 py-3 md:grid md:grid-cols-[11rem_1fr] md:px-5">
      <dt className="text-muted">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function OldNameNotice({ oldName, holders }: { oldName: string; holders: Company[] }) {
  return (
    <section className="mt-6 rounded-card bg-former px-4 py-3.5 md:px-5">
      <h2 className="text-lg font-semibold">
        {holders.length === 1
          ? "This company’s old name now belongs to another company"
          : `This company’s old name now belongs to ${holders.length} other companies`}
      </h2>
      <p className="mt-0.5">
        It used to be called {oldName}. If that is the name you were given, check which one you need:
      </p>
      <ul className="mt-1">
        {holders.map((c) => (
          <li key={c.companyNumber}>
            <Link
              href={`/company/${c.companyNumber}`}
              prefetch={false}
              className="inline-block py-3 font-semibold text-accent underline underline-offset-4"
            >
              {c.name}, {c.state}, {c.incorporated.slice(0, 4)}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function CompanyPage({ params }: Props) {
  const { number } = await params;
  const company = getCompany(number);
  if (!company) notFound(); // Lower-case numbers were already redirected in proxy.ts.
  const { similar, oldNameNowUsedBy } = getRelated(company);
  const statusMeaning = STATUS_MEANING[company.status];
  const sameNameCount = 1 + similar.filter((s) => s.relation === "same_name").length;

  return (
    <main>
      <PageTop>
        <BackToSearch />
        <div className="mt-2 flex gap-4">
          {/* The state is also written out below, so this is only for the eye. */}
          <span
            aria-hidden
            className="hidden size-14 shrink-0 place-items-center rounded-xl bg-sheet text-xl font-semibold text-accent select-none dark:bg-tile dark:text-on-tile md:grid"
          >
            {STATE_CODES[company.state]}
          </span>
          <div className="min-w-0">
            <h1 className={titleStyle}>{company.name}</h1>
            {company.oldName && <p className="mt-1 text-lg text-soft">Formerly {company.oldName}</p>}
            <p className="mt-2.5">
              <StatusLabel status={company.status} />
            </p>
            {statusMeaning && <p className="mt-1">{statusMeaning}</p>}
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <p className="mr-3 w-full text-lg md:w-auto">
                <CompanyNumber number={company.companyNumber} />
              </p>
              <CopyButton what="number" text={company.companyNumber} />
              <CopyButton what="link" />
            </div>
          </div>
        </div>
      </PageTop>

      <div className="mx-auto w-full max-w-[79rem] px-4 pb-12 md:px-8 md:pt-2">
        {sameNameCount > 1 && (
          <p className="mt-6 rounded-card bg-notice px-4 py-1 md:px-5">
            <strong className="font-semibold">{sameNameCount} companies have this exact name.</strong>{" "}
            <a
              href="#similar"
              className="inline-block py-3 font-semibold text-accent underline underline-offset-4"
            >
              Compare them
            </a>
          </p>
        )}
        {company.oldName && oldNameNowUsedBy.length > 0 && (
          <OldNameNotice oldName={company.oldName} holders={oldNameNowUsedBy} />
        )}

        <h2 className="mt-7 text-2xl font-semibold">Details</h2>
        <dl className="mt-3 divide-y divide-line rounded-card border border-line bg-sheet">
          <Detail label="State">{company.state}</Detail>
          <Detail label="Incorporated">{formatDate(company.incorporated)}</Detail>
          <Detail label="Paid-up capital">
            {formatRupees(company.paidUpCapitalInr)}{" "}
            <span className="text-muted">({formatCapital(company.paidUpCapitalInr)})</span>
          </Detail>
        </dl>

        <section id="similar" className="mt-10 scroll-mt-4">
          <h2 className="text-2xl font-semibold text-balance">Companies with the same or similar name</h2>
          {similar.length === 0 ? (
            <p className="mt-1">No other company in the list has a name like this one.</p>
          ) : (
            <>
              <p className="mt-1">
                <mark className="rounded-sm bg-pale px-1.5 text-ink">Highlighted</mark> details differ from{" "}
                {company.name} in {company.state}.
              </p>
              {(
                [
                  ["same_name", "Same name"],
                  ["similar_name", "Similar name"],
                  ["former_name", "Used to have this name"],
                ] as const
              ).map(([relation, title]) => {
                const group = similar.filter((s) => s.relation === relation);
                const isFirst = similar[0]?.relation === relation;
                return (
                  group.length > 0 && (
                    <CompanyList
                      key={relation}
                      title={title}
                      headingLevel={3}
                      showColumns={isFirst}
                      compareWith={company}
                      companies={group.map((s) => ({
                        company: s.company,
                        viaOldName: relation === "former_name",
                      }))}
                    />
                  )
                );
              })}
            </>
          )}
        </section>
      </div>
    </main>
  );
}
