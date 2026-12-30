"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { STATE_CODES, STATUSES, type State } from "../lib/companies/types";
import { recallLimit, rememberLimit, rememberPageParams, toPageParams } from "../lib/last-search";
import { MAX_QUERY_LENGTH } from "../lib/search/limits";
import { buttonStyle } from "./button-style";
import { HomeStart } from "./home-start";
import { PAGE_SIZE, Results } from "./results";
import { useSearch } from "./use-search";

const STATES = Object.keys(STATE_CODES);

function Filter({
  label,
  all,
  options,
  value,
  onChange,
}: {
  label: string;
  all: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  return (
    <div className="min-w-0 flex-1 md:max-w-56">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`mt-1 h-12 w-full rounded-md border px-3 text-base text-ink ${value ? "border-accent bg-former font-medium" : "border-edge bg-sheet"}`}
      >
        <option value="">{all}</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}

export function SearchPage({ states }: { states: [State, number][] }) {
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
      <div className="on-band bg-band text-white">
        <div className="mx-auto w-full max-w-5xl px-4 pt-5 pb-7 md:px-8 md:pt-10 md:pb-12">
          <h1 className="text-3xl leading-tight font-bold tracking-tight text-balance md:text-4xl">
            Find the right company
          </h1>
          <p className="mt-2 max-w-prose text-band-text">
            Different companies can share a name. Search, then check the details before you pick.
          </p>

          <form
            role="search"
            className="mt-6"
            onSubmit={(e) => {
              e.preventDefault();
              input.current?.blur(); // puts the phone keyboard away
            }}
          >
            <label htmlFor="q" className="text-sm font-medium">
              Company name, old name or company number
            </label>
            <div className="relative mt-1">
              <input
                ref={input}
                id="q"
                type="text"
                enterKeyHint="search"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                value={text}
                onChange={(e) => searchFor(e.target.value)}
                className="h-14 w-full rounded-lg bg-sheet pr-20 pl-4 text-lg text-ink"
              />
              {text && (
                <button
                  type="button"
                  onClick={() => {
                    searchFor("");
                    input.current?.focus();
                  }}
                  className="absolute inset-y-1.5 right-1.5 min-w-14 rounded-md px-3 font-medium text-accent hover:bg-tint"
                >
                  Clear
                </button>
              )}
            </div>
            <div className="mt-3 flex gap-3">
              <Filter
                label="State"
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
        className="mx-auto w-full max-w-5xl px-4 pt-7 pb-14 md:px-8 md:pt-9"
        aria-busy={phase === "loading"}
      >
        {phase === "idle" && (
          <HomeStart
            states={states}
            onSearch={(example) => {
              searchFor(example);
              window.scrollTo(0, 0);
            }}
            onState={(chosen) => {
              setState(chosen);
              window.scrollTo(0, 0);
            }}
          />
        )}
        {phase === "too_long" && (
          <p className="text-lg">
            That’s too long to be a company name. Keep it under {MAX_QUERY_LENGTH} characters.
          </p>
        )}
        {phase === "error" && (
          <div role="alert">
            <p className="text-lg font-semibold">{view.errorMessage}</p>
            <button type="button" onClick={retry} className={`mt-3 ${buttonStyle}`}>
              Try again
            </button>
          </div>
        )}
        {phase === "loading" && !data && <p className="text-muted">Searching…</p>}
        {data && (phase === "done" || phase === "loading") && (
          <div className={phase === "loading" ? "opacity-50 transition-opacity delay-200" : ""}>
            <Results
              data={data}
              limit={limit}
              onClear={clearFilters}
              onSearch={searchFor}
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
