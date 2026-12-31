import type { SearchResponse } from "./api/search-response";
import type { State } from "./companies/types";

export interface StateCount {
  state: State;
  count: number;
}

/** Fewer than this are easy to compare without help. */
const ENOUGH_TO_CHOOSE = 3;

/**
 * Where the companies are that share exactly the name that was typed. Empty when fewer than three
 * do, or when a state was typed too: that already puts its companies first.
 */
export function sameNameStates({ matches, stateInText }: SearchResponse): StateCount[] {
  const first = matches[0];
  if (!first || stateInText) return [];
  const { type } = first.reason;
  if (type !== "exact_name" && type !== "name_without_legal_form") return [];
  const holders = matches.filter((m) => m.reason.type === type).map((m) => m.company);
  // Typed without its ending, "Blue Peak" can stand for a Limited and a Private Limited.
  if (holders.length < ENOUGH_TO_CHOOSE || holders.some((c) => c.name !== first.company.name)) return [];

  const counts = new Map<State, number>();
  for (const { state } of holders) counts.set(state, (counts.get(state) ?? 0) + 1);
  return [...counts].map(([state, count]) => ({ state, count })).sort((a, b) => (a.state < b.state ? -1 : 1));
}
