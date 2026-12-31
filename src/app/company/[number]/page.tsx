import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackToSearch } from "../../../components/back-to-search";
import { CompanyList } from "../../../components/company-list";
import { CompanyNumber } from "../../../components/company-number";
import { CopyButton } from "../../../components/copy-button";
import { pageWidth, titleStyle } from "../../../components/page-top";
import { SaveButton } from "../../../components/save-button";
import { StatusLabel } from "../../../components/status-label";
import { getAllCompanies, getCompany, getRelated } from "../../../lib/companies/service";
import type { Company, Status } from "../../../lib/companies/types";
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
    <div className="rounded-card border border-line px-4 py-3 md:px-6 md:py-4">
      <dt className="text-muted">{label}</dt>
      <dd className="text-lg font-semibold md:text-xl">{children}</dd>
    </div>
  );
}

function OldNameNotice({ oldName, holders }: { oldName: string; holders: Company[] }) {
  return (
    <section className="mt-6 rounded-card bg-warning px-4 py-4 text-on-warning md:px-6">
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
              className="inline-block py-2.5 font-semibold text-warning-link underline underline-offset-4 focus-visible:outline-warning-link"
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
      <div className={`${pageWidth} pt-3 pb-12 md:pt-6`}>
        <BackToSearch />
        <h1 className={`mt-2 ${titleStyle}`}>{company.name}</h1>
        {company.oldName && (
          <p className="mt-1">
            <span className="rounded-[0.3125rem] bg-former box-decoration-clone px-1.75 py-0.5 text-on-former">
              Formerly {company.oldName}
            </span>
          </p>
        )}
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <p>
            <StatusLabel status={company.status} />
          </p>
          {statusMeaning && <p>{statusMeaning}</p>}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <p className="mr-2 w-full text-xl md:w-auto md:text-[1.375rem]">
            <CompanyNumber number={company.companyNumber} />
          </p>
          <CopyButton what="number" text={company.companyNumber} />
          <CopyButton what="link" />
          <SaveButton number={company.companyNumber} name={company.name} />
        </div>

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

        <h2 className="mt-8 text-xl font-semibold">Details</h2>
        <dl className="mt-3 grid gap-3 md:grid-cols-3 md:gap-4">
          <Detail label="State">{company.state}</Detail>
          <Detail label="Incorporated">{formatDate(company.incorporated)}</Detail>
          <Detail label="Paid-up capital">
            {formatRupees(company.paidUpCapitalInr)}{" "}
            <span className="inline-block font-normal text-muted">
              ({formatCapital(company.paidUpCapitalInr)})
            </span>
          </Detail>
        </dl>

        <section id="similar" className="mt-8 scroll-mt-4">
          <h2 className="text-xl font-semibold text-balance">Companies with the same or similar name</h2>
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
