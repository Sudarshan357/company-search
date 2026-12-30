import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackToSearch } from "../../../components/back-to-search";
import { CompanyList } from "../../../components/company-list";
import { CopyButton } from "../../../components/copy-button";
import { StatusLabel } from "../../../components/status-label";
import { getAllCompanies, getCompany, getRelated } from "../../../lib/companies/service";
import type { Company } from "../../../lib/companies/types";
import { formatCapital, formatDate, formatRupees } from "../../../lib/format";

interface Props {
  params: Promise<{ number: string }>;
}

/** Every company page is built ahead of time. */
export const generateStaticParams = () =>
  getAllCompanies().map((c) => ({ number: c.companyNumber }));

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
    <div className="px-4 py-3 md:grid md:grid-cols-[13rem_1fr] md:px-5">
      <dt className="text-sm text-muted md:text-base">{label}</dt>
      <dd className="text-lg md:text-base">{children}</dd>
    </div>
  );
}

function OldNameNotice({ oldName, holders }: { oldName: string; holders: Company[] }) {
  return (
    <section className="mt-6 rounded-lg bg-former px-4 py-3 md:px-5">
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
              className="inline-block py-2 font-medium text-accent underline underline-offset-4"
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
  const sameNameCount = 1 + similar.filter((s) => s.relation === "same_name").length;

  return (
    <main className="mx-auto w-full max-w-5xl px-4 pt-4 pb-16 md:px-8 md:pt-8">
      <BackToSearch />
      <h1 className="mt-3 text-3xl leading-tight font-bold tracking-tight text-balance md:text-4xl">
        {company.name}
      </h1>
      {company.oldName && <p className="mt-1 text-lg text-muted">Formerly {company.oldName}</p>}
      <p className="mt-3 font-mono text-lg break-all">{company.companyNumber}</p>
      <div className="mt-3 flex flex-wrap gap-3">
        <CopyButton text={company.companyNumber} label="Copy number" done="Number copied" />
        <CopyButton label="Copy link" done="Link copied" />
      </div>

      {sameNameCount > 1 && (
        <p className="mt-6 rounded-lg bg-notice px-4 py-3 md:px-5">
          <strong className="font-semibold">{sameNameCount} companies have this exact name.</strong>{" "}
          <a href="#similar" className="font-medium text-accent underline underline-offset-4">
            Compare them
          </a>
        </p>
      )}
      {company.oldName && oldNameNowUsedBy.length > 0 && (
        <OldNameNotice oldName={company.oldName} holders={oldNameNowUsedBy} />
      )}

      <h2 className="mt-8 text-xl font-semibold">Details</h2>
      <dl className="mt-3 divide-y divide-line rounded-lg border border-line bg-sheet">
        <Detail label="Status">
          <StatusLabel status={company.status} />
        </Detail>
        <Detail label="State">{company.state}</Detail>
        <Detail label="Incorporated">{formatDate(company.incorporated)}</Detail>
        <Detail label="Paid-up capital">
          {formatRupees(company.paidUpCapitalInr)}{" "}
          <span className="text-muted">({formatCapital(company.paidUpCapitalInr)})</span>
        </Detail>
        <Detail label="Old name">{company.oldName ?? "None on record"}</Detail>
        <Detail label="Company number">
          <span className="font-mono text-base break-all">{company.companyNumber}</span>
        </Detail>
      </dl>

      <section id="similar" className="mt-10 scroll-mt-4">
        <h2 className="text-xl font-semibold text-balance">Companies with the same or similar name</h2>
        {similar.length === 0 ? (
          <p className="mt-1">No other company in the list has a name like this one.</p>
        ) : (
          <>
            <p className="mt-1">
              <mark className="rounded-sm bg-differs px-1.5 py-0.5 text-ink">Highlighted</mark> details differ
              from {company.name} in {company.state}.
            </p>
            {(
              [
                ["same_name", "Same name"],
                ["similar_name", "Similar name"],
                ["former_name", "Used to have this name"],
              ] as const
            ).map(([relation, title]) => {
              const group = similar.filter((s) => s.relation === relation);
              return (
                group.length > 0 && (
                  <CompanyList
                    key={relation}
                    title={title}
                    headingLevel={3}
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
    </main>
  );
}
