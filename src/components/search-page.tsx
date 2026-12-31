"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { STATE_CODES, STATUSES, type Company } from "../lib/companies/types";
import { recallLimit, rememberLimit, rememberPageParams, toPageParams } from "../lib/last-search";
import { MAX_QUERY_LENGTH } from "../lib/search/limits";
import { takeSearchFocus } from "../lib/focus-search";
import { BackToHome } from "./back-to-home";
import { buttonStyle, mainButtonStyle } from "./button-style";
import { Examples } from "./examples";
import { Filter } from "./filter";
import { HeroPicture } from "./hero-picture";
import { HomeStart } from "./home-start";
import { Message } from "./message";
import { pageWidth } from "./page-top";
import { PAGE_SIZE, Results } from "./results";
import { StateButtons } from "./state-buttons";
import { useSameNameStates } from "./use-same-name-states";
import { useSearch } from "./use-search";

const STATES = Object.keys(STATE_CODES);

/** The search in an address. A link can carry anything, so unknown filters are dropped. */
function readSearch(address: Pick<URLSearchParams, "get">) {
  const readFilter = (name: string, allowed: readonly string[]) => {
    const value = address.get(name) ?? "";
    return allowed.includes(value) ? value : "";
  };
  return {
    text: address.get("q") ?? "",
    state: readFilter("state", STATES),
    status: readFilter("status", STATUSES),
  };
}

function SearchIcon({ className }: { className: string }) {
  return (
    // The opening ends on whichever of these the screen size shows.
    <svg
      data-search-icon
      aria-hidden
      viewBox="0 0 24 24"
      className={`size-6 fill-none stroke-2 ${className}`}
    >
      <circle cx="10" cy="10" r="6.5" />
      <path d="m15 15 6 6" strokeLinecap="round" />
    </svg>
  );
}

interface SearchPageProps {
  companies: number;
  states: number;
  /** The first companies from A to Z, for the home page. */
  first: Company[];
}

export function SearchPage({ companies, states, first }: SearchPageProps) {
  // The address holds the search, so reload, back and shared links all restore it.
  const address = useSearchParams();
  const [text, setText] = useState(() => readSearch(address).text);
  const [state, setState] = useState(() => readSearch(address).state);
  const [status, setStatus] = useState(() => readSearch(address).status);
  const pageParams = toPageParams({ text, state, status });
  const [limit, setLimit] = useState(() => recallLimit(pageParams) ?? PAGE_SIZE);
  // Results opened from a link start with the small top. Typing never changes it, so the box stays put.
  const [compact, setCompact] = useState(pageParams !== "");
  const input = useRef<HTMLInputElement>(null);
  const { view, retry } = useSearch({ text, state, status, limit });
  const sameNameStates = useSameNameStates(view, state, status);

  const tooLong = text.trim().length > MAX_QUERY_LENGTH;
  useEffect(() => {
    if (tooLong) return;
    // Shorter than the search pause, so the address is right before results show.
    const timer = setTimeout(() => {
      window.history.replaceState(null, "", pageParams ? `?${pageParams}` : window.location.pathname);
      rememberPageParams(pageParams);
    }, 150);
    return () => clearTimeout(timer);
  }, [pageParams, tooLong]);

  useEffect(() => {
    if (pageParams) rememberLimit(pageParams, limit);
  }, [pageParams, limit]);

  // Letters typed before this page was ready are in the box, but not in the state yet.
  useEffect(() => {
    const typedEarly = input.current?.value;
    if (typedEarly) setText(typedEarly);
    if (takeSearchFocus()) input.current?.focus();
  }, []);

  // After "Back to home", the browser's Back and Forward move between searches on this same page.
  useEffect(() => {
    function restore() {
      if (window.location.pathname !== "/") return;
      const search = readSearch(new URLSearchParams(window.location.search));
      const params = toPageParams(search);
      setText(search.text);
      setState(search.state);
      setStatus(search.status);
      setLimit(recallLimit(params) ?? PAGE_SIZE);
      setCompact(params !== "");
    }
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);

  function searchFor(value: string) {
    setText(value);
    setLimit(PAGE_SIZE);
  }
  function filterByState(value: string) {
    setState(value);
    setLimit(PAGE_SIZE);
  }
  function clearFilters() {
    setState("");
    setStatus("");
    setLimit(PAGE_SIZE);
  }

  /** A new step in the browser's history, so Back returns to these results. */
  function goHome() {
    window.history.replaceState(null, "", `/?${pageParams}`); // It may still be waiting to be written.
    window.history.pushState(null, "", "/");
    searchFor("");
    clearFilters();
    setCompact(false);
    window.scrollTo(0, 0);
    input.current?.focus({ preventScroll: true });
  }

  const { phase, data } = view;
  const announcement =
    phase === "done" && data ? (data.total > 0 ? `${data.total} found` : "No matches") : "";

  return (
    <main>
      <div data-search-area className={`glow ${compact ? "[--glow-end:100%]" : ""}`}>
        <div className={`relative ${pageWidth} ${compact ? "py-4 md:py-6" : "pt-6 pb-2 md:pt-14 xl:pb-0"}`}>
          <h1
            className={
              compact
                ? "sr-only"
                : "font-display text-4xl leading-10 font-bold tracking-[-0.02em] text-title min-[24rem]:text-[2.5rem] md:text-[4rem] md:leading-16"
            }
          >
            Find the right company
          </h1>
          {!compact && (
            <p className="mt-2 mb-4 text-soft md:mb-6 md:text-xl md:leading-8">
              Search by name, old name or company number
            </p>
          )}

          {/* One glass bar on a wide screen. On a phone the filters sit under it. */}
          <form
            role="search"
            className={`md:glass md:flex md:h-18 md:items-center md:rounded-2xl md:pr-2 md:pl-5 md:has-[#q:focus-visible]:outline-3 md:has-[#q:focus-visible]:outline-offset-2 md:has-[#q:focus-visible]:outline-accent ${compact ? "" : "xl:max-w-[44rem]"}`}
            onSubmit={(e) => {
              e.preventDefault();
              input.current?.blur(); // puts the phone keyboard away
              if (pageParams) setCompact(true);
            }}
          >
            <div className="glass flex h-16 items-center rounded-2xl pr-1.75 max-md:has-[#q:focus-visible]:outline-3 max-md:has-[#q:focus-visible]:outline-offset-2 max-md:has-[#q:focus-visible]:outline-accent md:contents">
              <SearchIcon className="hidden shrink-0 stroke-accent md:block" />
              <div className="relative h-full min-w-0 flex-1">
                <label htmlFor="q" className="sr-only">
                  Company name, old name or company number
                </label>
                {/* The room for Clear is always kept, so typing never changes the box. */}
                <input
                  ref={input}
                  id="q"
                  type="text"
                  enterKeyHint="search"
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  placeholder=" "
                  value={text}
                  onChange={(e) => searchFor(e.target.value)}
                  className="peer size-full rounded-2xl bg-transparent pr-16 pl-4 text-lg focus-visible:outline-none md:pl-3.5 md:text-[1.1875rem]"
                />
                {/* A real placeholder would be cut off with large text. This shows only while the box is empty. */}
                <span
                  data-hint
                  aria-hidden
                  className="pointer-events-none invisible absolute inset-y-0 right-1 left-4 flex items-center text-lg leading-none text-muted select-none peer-placeholder-shown:visible md:left-3.5 md:text-[1.1875rem]"
                >
                  <span>
                    Try Vasundhra Chemicals
                    <span className={`hidden ${compact ? "xl:inline" : ""}`}> or a company number</span>
                  </span>
                </span>
                {text && (
                  <button
                    type="button"
                    onClick={() => {
                      searchFor("");
                      input.current?.focus();
                    }}
                    className="absolute inset-y-2 right-1 min-w-14 rounded-xl px-2 font-semibold text-accent hover:bg-notice focus-visible:-outline-offset-3"
                  >
                    Clear
                  </button>
                )}
              </div>
              <button
                type="submit"
                aria-label="Search"
                className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent hover:opacity-90 md:hidden"
              >
                <SearchIcon className="stroke-on-accent" />
              </button>
            </div>
            <div className="mt-3 flex flex-col gap-3 min-[20rem]:flex-row md:contents">
              <Filter
                label="State"
                className="flex-5"
                all="All states"
                options={STATES}
                value={state}
                onChange={filterByState}
              />
              <Filter
                label="Status"
                className="flex-6" // "Under Liquidation" needs the room on a phone.
                all="All statuses"
                options={STATUSES}
                value={status}
                onChange={(v) => {
                  setStatus(v);
                  setLimit(PAGE_SIZE);
                }}
              />
            </div>
            <button type="submit" className={`ml-1 min-h-14 px-6! max-md:hidden ${mainButtonStyle}`}>
              Search
            </button>
          </form>
          {!compact && (
            <>
              <Examples onSearch={searchFor} className="mt-4 max-md:hidden xl:pb-12" />
              {/* Below a wide screen it makes way for the results. It sits under the box, so nothing above moves. */}
              <HeroPicture
                className={`mx-auto mt-3 aspect-[320/217] w-80 max-w-full xl:absolute xl:right-2 xl:bottom-6 xl:m-0 xl:aspect-auto xl:h-80 xl:w-118 ${pageParams ? "max-xl:hidden" : ""}`}
              />
              {pageParams && <div className="h-4 xl:hidden" />}
            </>
          )}
        </div>
      </div>

      <p role="status" className="sr-only">
        {announcement}
      </p>

      <div className={`${pageWidth} pt-5.5 pb-12 md:pt-10`} aria-busy={phase === "loading"}>
        {pageParams && (
          <div className="-mt-3 mb-1.5 md:-mt-5 md:mb-2">
            <BackToHome onHome={goHome} />
          </div>
        )}
        {phase === "idle" && (
          <HomeStart
            onSearch={searchFor}
            first={first}
            companies={companies}
            states={states}
            hasExamples={!compact}
          />
        )}
        {phase === "too_long" && (
          <Message
            title={`That’s too long to be a company name. Keep it under ${MAX_QUERY_LENGTH} characters.`}
          />
        )}
        {phase === "error" && (
          <div role="alert">
            <Message title={view.errorMessage ?? "Something went wrong."}>
              <button type="button" onClick={retry} className={`mt-3 ${buttonStyle}`}>
                Try again
              </button>
            </Message>
          </div>
        )}
        {phase === "loading" && !data && <p className="text-muted">Searching…</p>}
        {data && (phase === "done" || phase === "loading") && (
          <div className={phase === "loading" ? "opacity-50 transition-opacity delay-200" : ""}>
            <Results
              data={data}
              limit={limit}
              onClear={clearFilters}
              onState={filterByState}
              stateButtons={<StateButtons states={sameNameStates} selected={state} onState={filterByState} />}
              hasFilters={Boolean(state || status)}
              companies={companies}
              onExample={(example) => {
                // A filter that is still set could hide what the example is there to show.
                clearFilters();
                searchFor(example);
              }}
              onLimit={(next) => {
                // While a new search loads, these buttons still belong to the old one.
                if (data.query === text.trim()) setLimit(next);
              }}
            />
          </div>
        )}
      </div>
    </main>
  );
}
