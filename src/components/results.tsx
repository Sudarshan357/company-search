import { Fragment } from "react";
import type { SearchResponse } from "../lib/api/search-response";
import { countCompanies } from "../lib/format";
import { CORRECTED_TITLE, leftOutNote, noticeFor, type Notice } from "../lib/notice";
import type { State } from "../lib/companies/types";
import type { ReasonType } from "../lib/search";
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

interface Group {
  title: string;
  type: ReasonType;
  companies: ListedCompany[];
}

/** Matches arrive ranked, so each group is already one unbroken run. */
function groupMatches({ matches, stateInText, numberCheck }: SearchResponse): Group[] {
  // With a typed state, its companies come first and get their own headings.
  const typedState = stateInText?.state;
  const isMixed = new Set(matches.map((m) => m.company.state === typedState)).size > 1;
  const groups = new Map<string, Group>();
  for (const { company, reason, sameNameCount } of matches) {
    const place = !isMixed ? "" : company.state === typedState ? `, in ${typedState}` : ", in other states";
    const title = GROUP_TITLES[reason.type] + place;
    const group = groups.get(title) ?? { title, type: reason.type, companies: [] };
    const viaOldName = reason.field === "oldName" || numberCheck?.problem === "old_name";
    group.companies.push({ company, sameNameCount, viaOldName });
    groups.set(title, group);
  }
  return [...groups.values()];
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

/** The typed state and the State filter disagree. The filter wins, but never silently. */
function StateConflict({ data, onState }: Pick<ResultsProps, "data" | "onState">) {
  const typed = data.stateInText;
  if (!typed?.filterState) return null;
  return (
    <div className="mb-4 rounded-lg bg-former px-4 py-3 md:px-5">
      <h2 className="text-lg font-semibold">
        You typed {typed.state}, but the State filter is set to {typed.filterState}
      </h2>
      <p className="mt-0.5">
        The filter is being used, so only {typed.filterState} is shown. {typed.state} has{" "}
        {countCompanies(typed.inState)} that match.
      </p>
      <button type="button" onClick={() => onState(typed.state)} className={`mt-3 mb-1 ${buttonStyle}`}>
        Use {typed.state} instead
      </button>
    </div>
  );
}

/** Says how the text was read, whenever part of it was not used as a name. */
function ReadingNote({ data }: { data: SearchResponse }) {
  const { stateInText: typed, total, hiddenByFilters } = data;
  const others = total + hiddenByFilters - (typed?.inState ?? 0);
  const notes: string[] = [];
  const leftOut = leftOutNote(data);
  if (leftOut) notes.push(leftOut);
  if (typed && !typed.filterState) {
    if (typed.inState === 0) notes.push(`You typed ${typed.state}, but none of these is there.`);
    else if (others > 0) {
      notes.push(
        `You typed ${typed.state}, so companies there come first. Other states are listed below them.`,
      );
    }
  }
  return notes.length > 0 && <p className="mt-4">{notes.join(" ")}</p>;
}

function NoticeTitle({ title, corrected }: Notice) {
  if (!corrected) return <h2 className="text-lg font-semibold break-words">{title}</h2>;
  return (
    <h2 className="text-lg break-words">
      {CORRECTED_TITLE} “
      {corrected.map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          {word.corrected ? <strong className="font-bold">{word.text}</strong> : word.text}
        </Fragment>
      ))}
      ”
    </h2>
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
  hasFilters: boolean;
  onClear: () => void;
  onLimit: (limit: number) => void;
  onState: (state: State) => void;
}

export function Results(props: ResultsProps) {
  const { data, limit, hasFilters, onClear, onLimit, onState } = props;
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
          <StateConflict data={data} onState={onState} />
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
      <StateConflict data={data} onState={onState} />
      {notice ? (
        <div className={`rounded-lg px-4 py-3 md:px-5 ${notice.warning ? "bg-former" : "bg-notice"}`}>
          <NoticeTitle {...notice} />
          {notice.detail && <p className="mt-0.5 break-words">{notice.detail}</p>}
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <h2 className="text-xl font-semibold">
            {countCompanies(data.total)} {isBrowsing ? "in this list" : "found"}
          </h2>
          {isBrowsing && hasFilters && (
            <button type="button" onClick={onClear} className={buttonStyle}>
              Clear filters
            </button>
          )}
        </div>
      )}
      <ReadingNote data={data} />
      <HiddenNote count={data.hiddenByFilters} noun="match" onClear={onClear} />
      {groupMatches(data).map(({ title, type, companies }) => (
        <CompanyList
          key={title}
          title={title}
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
