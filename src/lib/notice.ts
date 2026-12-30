import type { SearchResponse } from "./api/search-response";
import { countCompanies } from "./format";

export interface Notice {
  title: string;
  detail?: string;
  /** Something the person typed is wrong, not just unclear. */
  warning?: boolean;
}

const COMPARE = "Check the state, year and company number before you pick one.";

/** The one line above the results that says how sure we are. */
export function noticeFor(r: SearchResponse): Notice | null {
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
