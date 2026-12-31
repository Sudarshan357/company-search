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
    <section>
      <h2 className="font-semibold">How to read a company number</h2>
      <div className="mt-3 rounded-xl border border-line bg-sheet px-4 py-3 md:px-5">
        <p className="text-lg">
          <CompanyNumber number={SAMPLE_NUMBER} />
        </p>
        <dl className="mt-2 space-y-1.5 border-t border-line pt-3">
          {numberParts(SAMPLE_NUMBER).map((part, i) => (
            <div
              key={part}
              className="grid min-[20rem]:grid-cols-[4.5rem_minmax(0,1fr)] items-baseline gap-x-3"
            >
              <dt className="font-mono">{part}</dt>
              <dd className="text-muted">{MEANINGS[i]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Shown until something is typed or filtered. */
export function HomeStart({ onSearch }: { onSearch: (text: string) => void }) {
  return (
    <>
      <p>Different companies can share a name. Search, then check the details before you pick.</p>
      <div className="mt-6 grid gap-x-10 gap-y-8 lg:grid-cols-2">
        <Examples onSearch={onSearch} />
        <NumberGuide />
      </div>
    </>
  );
}
