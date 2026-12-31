const EXAMPLES = [
  ["Vasundhra Chemicals", "Five companies share this name"],
  ["kaveria trading", "Spelling mistakes are fine"],
  ["Everline Foods", "Old names work too"],
] as const;

/** Shown until something is typed or filtered. */
export function HomeStart({ onSearch }: { onSearch: (text: string) => void }) {
  return (
    <>
      <p className="mb-6 max-w-prose">
        Different companies can share a name. Search, then check the details before you pick.
      </p>
      <h2 className="font-semibold">Try an example</h2>
      <ul className="mt-3 grid gap-3 sm:grid-cols-3">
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
    </>
  );
}
