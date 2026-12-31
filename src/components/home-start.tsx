import type { Company } from "../lib/companies/types";
import { AllCompanies } from "./all-companies";
import { CompanyNumber, numberParts } from "./company-number";
import { Examples } from "./examples";

const SAMPLE_NUMBER = "U24354DL2019PTC133291";
/** One for each part of the number, in order. */
const MEANINGS = [
  "U means not listed on a stock exchange. 24354 is the industry code.",
  "Registered in Delhi",
  "Registered in 2019",
  "Private limited company. PLC means public limited.",
  "Registration number",
];

function NumberGuide() {
  return (
    <section className="mt-8 rounded-card border border-line bg-sheet px-4 py-5 md:px-6">
      <h2 className="text-lg font-semibold">How to read a company number</h2>
      <p className="mt-2 text-lg lg:sr-only">
        <CompanyNumber number={SAMPLE_NUMBER} />
      </p>
      <dl className="mt-3 grid gap-x-5 gap-y-2 max-lg:border-t max-lg:border-line max-lg:pt-3 lg:grid-cols-[1.7fr_1fr_1fr_1.5fr_1.2fr]">
        {numberParts(SAMPLE_NUMBER).map((part, i) => (
          <div
            key={part}
            className="grid items-baseline gap-x-3 max-lg:min-[20rem]:grid-cols-[4.5rem_minmax(0,1fr)] lg:content-start"
          >
            <dt className="font-mono lg:mb-1 lg:justify-self-start lg:border-b-3 lg:border-pale lg:text-[1.5625rem]">
              {part}
            </dt>
            <dd className="text-muted">{MEANINGS[i]}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

interface HomeStartProps {
  onSearch: (text: string) => void;
  first: Company[];
  companies: number;
  states: number;
  /** The examples are already under the search box on a wide screen. */
  hasExamples: boolean;
}

/** Shown until something is typed or filtered. */
export function HomeStart({ onSearch, first, companies, states, hasExamples }: HomeStartProps) {
  return (
    <>
      <div className="gap-x-3 md:flex md:flex-wrap md:items-baseline">
        <h2 className="text-2xl font-semibold">All companies</h2>
        <p className="text-muted">
          {companies} companies in {states} states, A to Z
        </p>
      </div>
      <p className="mt-1 mb-3.5">
        Different companies can share a name. Search, then check the details before you pick.
      </p>
      <AllCompanies first={first} total={companies} />
      <Examples onSearch={onSearch} className={`mt-6 ${hasExamples ? "md:hidden" : ""}`} />
      <NumberGuide />
    </>
  );
}
