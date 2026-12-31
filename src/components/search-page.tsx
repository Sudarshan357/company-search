"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { STATE_CODES, STATUSES } from "../lib/companies/types";
import { recallLimit, rememberLimit, rememberPageParams, toPageParams } from "../lib/last-search";
import { MAX_QUERY_LENGTH } from "../lib/search/limits";
import { buttonStyle } from "./button-style";
import { HomeStart } from "./home-start";
import { Message } from "./message";
import { PAGE_SIZE, Results } from "./results";
import { useSearch } from "./use-search";

const STATES = Object.keys(STATE_CODES);

function Filter({
  label,
  all,
  options,
  value,
  onChange,
  className,
}: {
  label: string;
  all: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  className: string;
}) {
  const id = useId();
  return (
    <div className={`relative min-w-0 md:max-w-56 md:flex-1 ${className}`}>
      {/* "All states" and "Kerala" already say what this is to anyone who can see it. */}
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`h-12 w-full appearance-none rounded-xl pr-[calc(16px+0.625rem)] pl-3 text-ellipsis text-ink ${value ? "bg-differs font-semibold" : "bg-sheet"}`}
      >
        <option value="">{all}</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      {/* The browser's own arrow cannot be moved away from the edge. */}
      <svg
        data-arrow
        aria-hidden
        viewBox="0 0 10 6"
        className="pointer-events-none absolute top-1/2 right-[16px] w-2.5 -translate-y-1/2 fill-none stroke-ink stroke-2"
      >
        <path d="m1 1 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function SearchPage({ companies, states }: { companies: number; states: number }) {
  // The address holds the search, so reload, back and shared links all restore it.
  const address = useSearchParams();
  // A link can carry anything, so unknown filters are dropped.
  const readFilter = (name: string, allowed: readonly string[]) => {
    const value = address.get(name) ?? "";
    return allowed.includes(value) ? value : "";
  };
  const [text, setText] = useState(() => address.get("q") ?? "");
  const [state, setState] = useState(() => readFilter("state", STATES));
  const [status, setStatus] = useState(() => readFilter("status", STATUSES));
  const pageParams = toPageParams({ text, state, status });
  const [limit, setLimit] = useState(() => recallLimit(pageParams) ?? PAGE_SIZE);
  const input = useRef<HTMLInputElement>(null);
  const { view, retry } = useSearch({ text, state, status, limit });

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

  useEffect(() => rememberLimit(pageParams, limit), [pageParams, limit]);

  // Letters typed before this page was ready are in the box, but not in the state yet.
  useEffect(() => {
    const typedEarly = input.current?.value;
    if (typedEarly) setText(typedEarly);
  }, []);

  function searchFor(value: string) {
    setText(value);
    setLimit(PAGE_SIZE);
  }
  function clearFilters() {
    setState("");
    setStatus("");
    setLimit(PAGE_SIZE);
  }

  const { phase, data } = view;
  const announcement =
    phase === "done" && data ? (data.total > 0 ? `${data.total} found` : "No matches") : "";

  return (
    <main>
      {/* The usual blue outline cannot be seen on blue, so focus is yellow here. */}
      <div
        data-search-area
        className="border-b border-band bg-band text-white [--focus:var(--color-focus-on-band)]"
      >
        <div className="mx-auto w-full max-w-[79rem] px-4 pt-4 pb-4 md:px-8 md:pt-6 md:pb-6">
          <h1 className="text-[1.75rem] leading-tight font-semibold md:text-[2rem]">
            Find the right company
          </h1>

          <form
            role="search"
            className="mt-2"
            onSubmit={(e) => {
              e.preventDefault();
              input.current?.blur(); // puts the phone keyboard away
            }}
          >
            <label htmlFor="q">Company name, old name or company number</label>
            <div className="relative mt-1.5">
              <svg
                data-search-icon
                aria-hidden
                viewBox="0 0 24 24"
                className="pointer-events-none absolute top-1/2 left-3.5 size-6 -translate-y-1/2 fill-none stroke-accent stroke-[2.5]"
              >
                <circle cx="10" cy="10" r="6.5" />
                <path d="m15 15 6 6" strokeLinecap="round" />
              </svg>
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
                className="peer h-16 w-full rounded-2xl bg-sheet pr-18 text-ink pl-12 text-lg md:pr-20 md:pl-13 md:text-xl"
              />
              {/* A real placeholder cannot differ by screen size. This shows only while the box is empty. */}
              <span
                data-hint
                aria-hidden
                className="pointer-events-none invisible absolute inset-y-0 right-3 left-12 flex items-center text-lg leading-none text-muted select-none peer-placeholder-shown:visible md:left-13 md:text-xl"
              >
                <span>
                  Try Vasundhra Chemicals<span className="hidden md:inline"> or a company number</span>
                </span>
              </span>
              {text && (
                <button
                  type="button"
                  onClick={() => {
                    searchFor("");
                    input.current?.focus();
                  }}
                  className="absolute inset-y-2 right-1.5 min-w-14 rounded-sm px-2.5 font-semibold text-accent [--focus:var(--color-accent)] hover:bg-notice focus-visible:-outline-offset-3"
                >
                  Clear
                </button>
              )}
            </div>
            <p className="mt-1.5 md:text-sm">
              Searching {companies} companies in {states} states
            </p>
            <div className="mt-3 flex flex-col gap-3 min-[20rem]:flex-row">
              <Filter
                label="State"
                className="flex-5"
                all="All states"
                options={STATES}
                value={state}
                onChange={(v) => {
                  setState(v);
                  setLimit(PAGE_SIZE);
                }}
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
          </form>
        </div>
      </div>

      <p role="status" className="sr-only">
        {announcement}
      </p>

      <div
        className="mx-auto w-full max-w-[79rem] px-4 pt-4 pb-12 md:px-8 md:pt-6"
        aria-busy={phase === "loading"}
      >
        {phase === "idle" && <HomeStart onSearch={searchFor} />}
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
              onState={(next) => {
                setState(next);
                setLimit(PAGE_SIZE);
              }}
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
