import type { State } from "../lib/companies/types";

const EXAMPLES = [
  ["Vasundhra Chemicals", "Five companies share this name"],
  ["kaveria trading", "Spelling mistakes are fine"],
  ["Everline Foods", "Old names work too"],
  ["CIN: U24354DL2019PTC133291", "Paste a company number"],
] as const;

interface HomeStartProps {
  states: [State, number][];
  onSearch: (text: string) => void;
  onState: (state: State) => void;
}

/** What the page offers before anything has been typed. */
export function HomeStart({ states, onSearch, onState }: HomeStartProps) {
  return (
    <>
      <h2 className="text-xl font-semibold">Try a search</h2>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {EXAMPLES.map(([example, what]) => (
          <li key={example}>
            <button
              type="button"
              onClick={() => onSearch(example)}
              className="h-full w-full rounded-lg border border-line bg-sheet px-4 py-3 text-left hover:border-accent"
            >
              <span className="block font-semibold break-words text-accent">{example}</span>
              <span className="mt-0.5 block text-muted">{what}</span>
            </button>
          </li>
        ))}
      </ul>
      <h2 className="mt-10 text-xl font-semibold">Browse by state</h2>
      <ul className="mt-3 grid grid-cols-2 gap-x-6 sm:grid-cols-3 md:grid-cols-5">
        {states.map(([state, count]) => (
          <li key={state} className="border-b border-line">
            <button
              type="button"
              onClick={() => onState(state)}
              className="flex min-h-12 w-full items-center justify-between gap-2 text-left font-medium text-accent underline-offset-4 hover:underline"
            >
              {state} <span className="font-normal text-muted tabular-nums">{count}</span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
