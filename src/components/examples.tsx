const EXAMPLES = [
  ["Vasundhra Chemicals", "Five companies share this name"],
  ["kaveria trading", "Spelling mistakes are fine"],
  ["Everline Foods", "Old names work too"],
  ["Yashodeep Agro 1985", "Add a year or state to narrow it down"],
] as const;

/** Searches to tap, each showing something the search can do. */
export function Examples({
  onSearch,
  className = "",
}: {
  onSearch: (text: string) => void;
  className?: string;
}) {
  return (
    <section aria-label="Try an example" className={`flex flex-wrap items-center gap-2 ${className}`}>
      <p aria-hidden className="text-muted">
        Try
      </p>
      <ul className="contents">
        {EXAMPLES.map(([example, what]) => (
          <li key={example}>
            {/* Easy to tap: the area reaches a little past the edge. */}
            <button
              type="button"
              title={what}
              onClick={() => onSearch(example)}
              className="relative rounded-full border border-pale bg-sheet px-3.5 py-1.25 font-semibold text-accent after:absolute after:-inset-1.25 hover:bg-hover"
            >
              {example}
              <span className="sr-only">. {what}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
