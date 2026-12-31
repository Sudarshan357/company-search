import { CompanyNumber, numberParts } from "./company-number";

const EXAMPLES = [
  ["Vasundhra Chemicals", "Five companies share this name"],
  ["kaveria trading", "Spelling mistakes are fine"],
  ["Everline Foods", "Old names work too"],
] as const;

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
      <div className="mt-3 rounded-md border border-line bg-sheet px-4 py-3 md:px-5">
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
        <section>
          <h2 className="font-semibold">Try an example</h2>
          <ul className="mt-3 divide-y divide-line overflow-hidden rounded-md border border-line bg-sheet">
            {EXAMPLES.map(([example, what]) => (
              <li key={example}>
                <button
                  type="button"
                  onClick={() => onSearch(example)}
                  className="w-full px-4 py-3 text-left hover:bg-hover focus-visible:-outline-offset-3 md:px-5"
                >
                  <span className="block font-semibold break-words text-accent">{example}</span>
                  <span className="block text-muted">{what}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
        <NumberGuide />
      </div>
    </>
  );
}
