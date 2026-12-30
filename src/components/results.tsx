import type { SearchResponse } from "../lib/api/search-response";
import { countCompanies } from "../lib/format";
import { noticeFor } from "../lib/notice";
import type { Match, ReasonType } from "../lib/search";
import { buttonStyle } from "./button-style";
import { CompanyList, type ListedCompany } from "./company-list";

const GROUP_TITLES: Record<ReasonType, string> = {
  exact_number: "Exact company number",
  exact_name: "Exact name",
  name_without_legal_form: "Same name",
  different_legal_form: "Same name, different legal form",
  exact_old_name: "Used to have this name",
  old_name_different_legal_form: "Used to have this name, different legal form",
  partial: "Contains what you typed",
  misspelling: "Close spelling",
  fits_filters: "A to Z",
};

/** Matches per page. */
export const PAGE_SIZE = 20;
const MORE_STEP = 40;
const CLOSEST_SHOWN = 5;

/** Matches arrive ranked, so each reason is already one unbroken run. */
function groupByReason(matches: Match[]) {
  const groups = new Map<ReasonType, ListedCompany[]>();
  for (const { company, reason, sameNameCount } of matches) {
    const group = groups.get(reason.type) ?? [];
    group.push({ company, sameNameCount, viaOldName: reason.field === "oldName" });
    groups.set(reason.type, group);
  }
  return [...groups];
}

function HiddenNote({ count, noun, onClear }: { count: number; noun: string; onClear: () => void }) {
  if (count === 0) return null;
  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
      <p>
        Your filters are hiding {count} {count === 1 ? noun : noun === "match" ? "matches" : `${noun}s`}.
      </p>
      <button type="button" onClick={onClear} className={buttonStyle}>
        Clear filters
      </button>
    </div>
  );
}

/** Says how the text was read, whenever part of it was not used as a name. */
function ReadingNote({ data, onSearch }: { data: SearchResponse; onSearch: (text: string) => void }) {
  const { stateInText, ignoredWords, searchedText } = data;
  const onlyThisState = stateInText?.found && stateInText.otherStates > 0;
  if (!searchedText || (!onlyThisState && stateInText?.found !== false && !ignoredWords.length)) return null;
  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
      <p>
        {ignoredWords.length > 0 && <>Left out {ignoredWords.map((w) => `“${w}”`).join(", ")}. </>}
        {onlyThisState && (
          <>
            Showing {stateInText.state} only, because you typed it. {stateInText.otherStates} more in other
            states.
          </>
        )}
        {stateInText?.found === false && <>None of these is in {stateInText.state}.</>}
      </p>
      {onlyThisState && (
        <button type="button" onClick={() => onSearch(searchedText)} className={buttonStyle}>
          Show all states
        </button>
      )}
    </div>
  );
}

function ShowMore({ shown, total, onMore }: { shown: number; total: number; onMore: () => void }) {
  if (shown >= total) return null;
  return (
    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
      <button type="button" onClick={onMore} className={buttonStyle}>
        Show more
      </button>
      <p className="text-muted">
        Showing {shown} of {total}
      </p>
    </div>
  );
}

function NoMatch({ data, limit, onClear, onLimit }: ResultsProps) {
  // Suggestions are long shots, so show a few until asked for the rest.
  const showAll = limit > PAGE_SIZE;
  const closest = showAll ? data.closest : data.closest.slice(0, CLOSEST_SHOWN);
  const rest = data.closestTotal - closest.length;
  const unknown = data.unknownWords.map((w) => `“${w}”`).join(", ");
  return (
    <>
      <h2 className="text-xl font-semibold break-words">No company matches “{data.query}”</h2>
      {unknown && !data.numberCheck && (
        <p className="mt-1 break-words">No name in the list contains {unknown}.</p>
      )}
      <HiddenNote count={data.hiddenByFilters} noun="close name" onClear={onClear} />
      {closest.length > 0 && (
        <>
          <CompanyList dashed title="Closest names (not a match)" companies={closest} />
          {rest > 0 && (
            <button
              type="button"
              onClick={() => onLimit(Math.max(data.closestTotal, PAGE_SIZE + 1))}
              className={`mt-5 ${buttonStyle}`}
            >
              Show the other {rest}
            </button>
          )}
        </>
      )}
      <h3 className="mt-6 font-semibold">What to try</h3>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        <li>Type only the first word of the name.</li>
        <li>Try a name the company used before.</li>
        <li>Use the 21-character company number, if you have it.</li>
      </ul>
    </>
  );
}

interface ResultsProps {
  data: SearchResponse;
  limit: number;
  onClear: () => void;
  onLimit: (limit: number) => void;
  onSearch: (text: string) => void;
}

export function Results(props: ResultsProps) {
  const { data, limit, onClear, onLimit, onSearch } = props;
  switch (data.status) {
    case "no_match":
      return <NoMatch {...props} />;
    case "no_searchable_text":
      return <p className="text-lg">Type a name in English letters, or a company number.</p>;
    case "too_general":
      return <p className="text-lg">That’s too short or too common to search. Add the company’s own name.</p>;
    case "filtered_out":
      return (
        <>
          <h2 className="text-xl font-semibold">Nothing matches with these filters</h2>
          <HiddenNote count={data.hiddenByFilters} noun="match" onClear={onClear} />
        </>
      );
  }

  const notice = noticeFor(data);
  const isBrowsing = data.matches[0]?.reason.type === "fits_filters";
  // The notice already counts these, so their rows need not repeat it.
  const nameHolders = data.exactNameCount || data.nameWithoutFormCount;
  const countedInNotice = (type: ReasonType, companies: ListedCompany[]) =>
    (type === "exact_name" || type === "name_without_legal_form") &&
    companies.every((c) => c.sameNameCount === nameHolders);
  return (
    <>
      {notice ? (
        <div className={`rounded-lg px-4 py-3 md:px-5 ${notice.warning ? "bg-former" : "bg-notice"}`}>
          <h2 className="text-lg font-semibold break-words">{notice.title}</h2>
          {notice.detail && <p className="mt-0.5 break-words">{notice.detail}</p>}
        </div>
      ) : (
        <h2 className="text-lg font-semibold">
          {countCompanies(data.total)} {isBrowsing ? "in this list" : "found"}
        </h2>
      )}
      <ReadingNote data={data} onSearch={onSearch} />
      <HiddenNote count={data.hiddenByFilters} noun="match" onClear={onClear} />
      {groupByReason(data.matches).map(([type, companies]) => (
        <CompanyList
          key={type}
          title={GROUP_TITLES[type]}
          companies={
            countedInNotice(type, companies)
              ? companies.map((c) => ({ ...c, sameNameCount: undefined }))
              : companies
          }
        />
      ))}
      <ShowMore shown={data.matches.length} total={data.total} onMore={() => onLimit(limit + MORE_STEP)} />
    </>
  );
}
