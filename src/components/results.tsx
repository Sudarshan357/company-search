import Link from "next/link";
import { Fragment } from "react";
import type { SearchResponse } from "../lib/api/search-response";
import { countCompanies } from "../lib/format";
import { matchedWords } from "../lib/highlight";
import { CORRECTED_TITLE, noticeFor, readingNote, type Notice } from "../lib/notice";
import type { Company, State } from "../lib/companies/types";
import type { ReasonType } from "../lib/search";
import { buttonStyle, mainButtonStyle } from "./button-style";
import { CompanyList, type ListedCompany } from "./company-list";
import { Examples } from "./examples";
import { Message } from "./message";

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
  starts_with: "A to Z",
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
function groupMatches({
  matches,
  stateInText,
  yearInText,
  numberCheck,
  searchedText,
}: SearchResponse): Group[] {
  // Next to a company number, the name is what is left of the text.
  const typedNames = numberCheck ? [numberCheck.name, searchedText] : [searchedText];
  // With a typed state or year, its companies come first and get their own headings.
  const typedState = stateInText?.state;
  const isMixed = new Set(matches.map((m) => m.company.state === typedState)).size > 1;
  const typedYear = yearInText?.year;
  const isInYear = (c: Company) => c.incorporated.slice(0, 4) === typedYear;
  const isYearMixed = new Set(matches.map((m) => isInYear(m.company))).size > 1;
  const groups = new Map<string, Group>();
  for (const { company, reason, sameNameCount } of matches) {
    const place = !isMixed ? "" : company.state === typedState ? `, in ${typedState}` : ", in other states";
    const year = !isYearMixed ? "" : isInYear(company) ? `, registered in ${typedYear}` : ", other years";
    const title = GROUP_TITLES[reason.type] + place + year;
    const group = groups.get(title) ?? { title, type: reason.type, companies: [] };
    const viaOldName = reason.field === "oldName" || numberCheck?.problem === "old_name";
    const isNameMatch = reason.field === "name" && reason.type !== "starts_with";
    group.companies.push({
      company,
      sameNameCount,
      viaOldName,
      matchedWords: isNameMatch ? matchedWords(typedNames, company.name) : [],
    });
    groups.set(title, group);
  }
  return [...groups.values()];
}

interface HiddenNoteProps {
  count: number;
  noun: string;
  centered?: boolean;
  onClear: () => void;
}

function HiddenNote({ count, noun, centered, onClear }: HiddenNoteProps) {
  if (count === 0) return null;
  return (
    <div className={`mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 ${centered ? "justify-center" : ""}`}>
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
    <div className="mb-4 rounded-card bg-warning px-4 py-3.5 text-on-warning md:px-5">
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
  const note = readingNote(data);
  return note && <p className="mt-4">{note}</p>;
}

function NoticeTitle({ title, corrected }: Notice) {
  if (!corrected) return <h2 className="text-lg font-semibold break-words">{title}</h2>;
  return (
    <h2 className="text-lg font-normal break-words">
      {CORRECTED_TITLE} “
      {corrected.map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          {word.corrected ? <strong className="font-semibold">{word.text}</strong> : word.text}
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

function NoMatch({ data, limit, companies, onClear, onLimit, onExample, onSuggestion }: ResultsProps) {
  // Suggestions are long shots, so show a few until asked for the rest.
  const showAll = limit > PAGE_SIZE;
  const closest = showAll ? data.closest : data.closest.slice(0, CLOSEST_SHOWN);
  const rest = data.closestTotal - closest.length;
  return (
    <>
      <Message title={`No company matches “${data.query}”`}>
        {data.didYouMean && (
          <p className="mb-2 text-lg">
            Did you mean{" "}
            <button
              type="button"
              onClick={() => onSuggestion(data.didYouMean!)}
              className="relative font-semibold text-accent underline underline-offset-4 after:absolute after:-inset-2.5"
            >
              {data.didYouMean}
            </button>
            ?
          </p>
        )}
        {data.numberCheck ? (
          <p>No company has this number. Check each letter and digit, or search by name.</p>
        ) : (
          <p>Type only the first word, try an old name, or use the 21-character company number.</p>
        )}
        <HiddenNote centered count={data.hiddenByFilters} noun="close name" onClear={onClear} />
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-4">
          <Link href="/companies" prefetch={false} className={mainButtonStyle}>
            Browse all {companies} companies
          </Link>
          <Examples onSearch={onExample} className="justify-center" />
        </div>
      </Message>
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
    </>
  );
}

interface ResultsProps {
  data: SearchResponse;
  limit: number;
  hasFilters: boolean;
  /** How many companies there are to browse. */
  companies: number;
  onExample: (text: string) => void;
  /** Searches for a suggested name and keeps the filters. */
  onSuggestion: (text: string) => void;
  onClear: () => void;
  onLimit: (limit: number) => void;
  onState: (state: State) => void;
  /** Goes between the notice and the lists. */
  stateButtons: React.ReactNode;
}

export function Results(props: ResultsProps) {
  const { data, limit, hasFilters, onClear, onLimit, onState, stateButtons } = props;
  switch (data.status) {
    case "no_match":
      if (data.startsWith) {
        return (
          <Message
            title={`No company name starts with ${data.startsWith}. Keep typing or try another letter.`}
          />
        );
      }
      return <NoMatch {...props} />;
    case "no_searchable_text":
      return <Message title="Type a name in English letters, or a company number." />;
    case "too_general":
      return <Message title="Add the company’s own name to search." />;
    case "filtered_out":
      return (
        <>
          <StateConflict data={data} onState={onState} />
          <div className="mb-4 empty:hidden">{stateButtons}</div>
          <Message title="Nothing matches with these filters">
            <HiddenNote centered count={data.hiddenByFilters} noun="match" onClear={onClear} />
          </Message>
        </>
      );
  }

  const notice = noticeFor(data);
  const isBrowsing = data.matches[0]?.reason.type === "fits_filters";
  const foundText = data.startsWith
    ? `${data.total === 1 ? "starts" : "start"} with ${data.startsWith}`
    : isBrowsing
      ? "in this list"
      : "found";
  // The notice already counts these, so their rows need not repeat it.
  const nameHolders = data.exactNameCount || data.nameWithoutFormCount;
  const countedInNotice = (type: ReasonType, companies: ListedCompany[]) =>
    (type === "exact_name" || type === "name_without_legal_form") &&
    companies.every((c) => c.sameNameCount === nameHolders);
  return (
    <>
      <StateConflict data={data} onState={onState} />
      {notice ? (
        <div
          className={`rounded-card px-4.5 py-3.5 md:px-5 ${notice.warning ? "bg-warning text-on-warning" : "bg-notice"}`}
        >
          <NoticeTitle {...notice} />
          {notice.detail && <p className="mt-0.5 break-words">{notice.detail}</p>}
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <h2 className="text-xl font-semibold">
            {countCompanies(data.total)} {foundText}
          </h2>
          {isBrowsing && hasFilters && (
            <button type="button" onClick={onClear} className={buttonStyle}>
              Clear filters
            </button>
          )}
        </div>
      )}
      {stateButtons}
      <ReadingNote data={data} />
      <HiddenNote count={data.hiddenByFilters} noun="match" onClear={onClear} />
      {groupMatches(data).map(({ title, type, companies }, i) => (
        <CompanyList
          key={title}
          title={title}
          showColumns={i === 0}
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
