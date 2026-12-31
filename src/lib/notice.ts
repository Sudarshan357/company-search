import type { SearchResponse } from "./api/search-response";
import type { Status } from "./companies/types";
import type { CorrectedWord } from "./search";
import { countCompanies } from "./format";

export interface Notice {
  title: string;
  detail?: string;
  /** The words quoted in the title, so the page can show the corrected ones in bold. */
  corrected?: CorrectedWord[];
  /** Something the person typed is wrong, not just unclear. */
  warning?: boolean;
}

export const CORRECTED_TITLE = "Showing results for";
const COMPARE = "Check the state, year and company number before you pick one.";

const STATUS_COMPANIES: Record<Status, string> = {
  Active: "active companies",
  Amalgamated: "amalgamated companies",
  "Strike Off": "struck off companies",
  "Under Liquidation": "companies under liquidation",
};

/** Says which words were not used, and what to use instead of a typed status. */
export function leftOutNote({ ignoredWords, statusInText }: SearchResponse): string | null {
  if (ignoredWords.length === 0) return null;
  const leftOut = `Left out ${ignoredWords.map((w) => `“${w}”`).join(", ")}.`;
  if (!statusInText) return leftOut;
  return `${leftOut} Use the Status filter to see only ${STATUS_COMPANIES[statusInText]}.`;
}

/** Says that a typed state was used, and how. A clash with the State filter has its own message. */
export function stateNote({ stateInText: typed, total, hiddenByFilters }: SearchResponse): string | null {
  if (!typed || typed.filterState) return null;
  if (typed.inState === 0) return `You typed ${typed.state}, but none of these is there.`;
  return total + hiddenByFilters > typed.inState
    ? `You typed ${typed.state}, so companies there come first. Other states are listed below them.`
    : `You typed ${typed.state}, so only companies there are listed.`;
}

/** Says that a typed year was used, and how. */
function yearNote(r: SearchResponse): string | null {
  const { yearInText: typed, yearHiddenByFilters: hidden, stateInText, total, hiddenByFilters } = r;
  if (!typed) return null;
  const { year, inYear } = typed;
  if (inYear === 0 && hidden > 0) {
    const companies = hidden === 1 ? "the only company" : `all ${hidden} companies`;
    return `You typed ${year}. Your filters are hiding ${companies} registered that year.`;
  }
  if (inYear === 0) return `You typed ${year}, but none of these was registered that year, so all are shown.`;
  if (inYear === total) return `You typed ${year}, and all of these were registered that year.`;
  const inState = stateInText?.inState ?? 0;
  const isGroupedByState = !stateInText?.filterState && inState > 0 && inState < total + hiddenByFilters;
  return isGroupedByState
    ? `Companies registered in ${year} come first in each group.`
    : `You typed ${year}, so companies registered that year come first. Other years are listed below them.`;
}

/** Everything to say about how the text was read, whenever part of it was not used as a name. */
export function readingNote(r: SearchResponse): string | null {
  // A year that was used for the order was not left out.
  const ignoredWords = r.ignoredWords.filter((w) => w !== r.yearInText?.year);
  const notes = [leftOutNote({ ...r, ignoredWords }), stateNote(r), yearNote(r)].filter(Boolean);
  return notes.length > 0 ? notes.join(" ") : null;
}

/** The one line above the results that says how sure we are. */
export function noticeFor(r: SearchResponse): Notice | null {
  const notice = mainNotice(r);
  if (!r.stateCheck || r.matches.length === 0) return notice;
  const wrongState = `This company is in ${r.stateCheck.actual}, not ${r.stateCheck.typed}`;
  if (!notice) {
    return { title: wrongState, detail: "Check that this is the company you mean.", warning: true };
  }
  return { ...notice, detail: `${notice.detail ?? ""} ${wrongState}.`.trim() };
}

function mainNotice(r: SearchResponse): Notice | null {
  const first = r.matches[0];
  if (!first) return null;

  if (r.numberCheck?.problem === "name_differs") {
    const others = r.matches.length > 1 ? " Companies with the name you typed are listed below it." : "";
    return {
      title: "The name and number don’t match",
      detail: `You typed “${r.numberCheck.name}”, but ${r.numberCheck.number} belongs to a company with a different name.${others}`,
      warning: true,
    };
  }
  if (r.numberCheck?.problem === "name_unconfirmed") {
    return {
      title: "We couldn’t confirm the name",
      detail: "This company has the number you typed, but the rest of the text doesn’t include its name.",
    };
  }
  if (r.numberCheck?.problem === "old_name") {
    return {
      title: `Formerly ${first.company.oldName}`,
      detail: `The number is right. This company is now called ${first.company.name}.`,
    };
  }
  if (r.numberCheck?.problem === "not_found" && first.reason.field !== "companyNumber") {
    return {
      title: "No company has this number",
      detail: `${r.numberCheck.number} isn’t in the list. These match the name you typed.`,
      warning: true,
    };
  }

  if (r.correctedTo) {
    const { words, oldName } = r.correctedTo;
    const name = words.map((w) => w.text).join(" ");
    const asTyped = `No company matches “${r.query}” as typed.`;
    const old = {
      all: ` “${name}” is an old name.`,
      some: " Some of these companies used this name before.",
      none: "",
    }[oldName];
    return { title: `${CORRECTED_TITLE} “${name}”`, detail: asTyped + old, corrected: words };
  }

  if (first.reason.type === "misspelling") {
    return first.reason.field === "companyNumber"
      ? { title: "No company has this number, showing the closest one" }
      : { title: "No exact match, showing close spellings" };
  }

  const usedTo =
    r.formerNameCount > 0
      ? `${countCompanies(r.formerNameCount)} used to have this name.`
      : undefined;

  if (r.exactNameCount > 1) {
    return {
      title: `${countCompanies(r.exactNameCount)} have this exact name`,
      detail: usedTo ? `${COMPARE} ${usedTo}` : COMPARE,
    };
  }
  if (r.nameWithoutFormCount > 1) {
    const identical = r.matches.some((m) => m.sameNameCount === r.nameWithoutFormCount);
    return {
      title: identical
        ? `${countCompanies(r.nameWithoutFormCount)} have this exact name`
        : `${countCompanies(r.nameWithoutFormCount)} are called “${r.searchedText}”, with different endings`,
      detail: usedTo ? `${COMPARE} ${usedTo}` : COMPARE,
    };
  }
  if (r.exactNameCount + r.nameWithoutFormCount === 1) {
    return usedTo ? { title: "1 company has this name today", detail: usedTo } : null;
  }
  if (r.formerNameCount > 0) {
    return {
      title: `This is an old name of ${countCompanies(r.formerNameCount)}`,
      detail: "No company has this exact name today.",
    };
  }
  if (first.reason.type === "different_legal_form") {
    return { title: "No company has this exact name", detail: "Showing the same name with a different legal form." };
  }
  return null;
}
