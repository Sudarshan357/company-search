const EXAMPLES = [
  ["Vasundhra Chemicals", "Five companies share this name"],
  ["kaveria trading", "Spelling mistakes are fine"],
  ["Everline Foods", "Old names work too"],
  ["Yashodeep Agro 1985", "Add a year or state to narrow it down"],
] as const;

/** Searches to tap, each showing something the search can do. */
export function Examples({ onSearch }: { onSearch: (text: string) => void }) {
  return (
    <section>
      <h2 className="font-semibold">Try an example</h2>
      <ul className="mt-3 divide-y divide-line overflow-hidden rounded-xl border border-line bg-sheet">
        {EXAMPLES.map(([example, what]) => (
          <li key={example} className="group">
            <button
              type="button"
              onClick={() => onSearch(example)}
              className="w-full px-4 py-3 text-left hover:bg-hover group-first:rounded-t-xl group-last:rounded-b-xl focus-visible:-outline-offset-3 md:px-5"
            >
              <span className="block font-semibold break-words text-accent">{example}</span>
              <span className="block text-muted">{what}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
