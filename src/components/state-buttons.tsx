import type { StateCount } from "../lib/same-name-states";
import type { State } from "../lib/companies/types";

interface StateButtonsProps {
  states: StateCount[];
  /** The State filter. Empty for all states. */
  selected: string;
  onState: (state: State | "") => void;
}

/** One tap to the right state when several companies share a name. Sets the State filter. */
export function StateButtons({ states, selected, onState }: StateButtonsProps) {
  if (states.length === 0) return null;
  const total = states.reduce((sum, s) => sum + s.count, 0);
  const choices: { state: State | ""; count: number }[] = [{ state: "", count: total }, ...states];
  return (
    <div role="group" aria-label="Companies with this name, by state" className="mt-4 flex flex-wrap gap-2">
      {choices.map(({ state, count }) => (
        <button
          key={state}
          type="button"
          aria-pressed={selected === state}
          onClick={() => onState(state)}
          className={`min-h-11 rounded-xl border px-4 font-semibold ${
            selected === state
              ? "border-accent bg-accent text-on-accent"
              : "border-pale bg-sheet text-accent hover:bg-notice"
          }`}
        >
          {state || "All states"} ({count})
        </button>
      ))}
    </div>
  );
}
