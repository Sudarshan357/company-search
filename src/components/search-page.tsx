"use client";

import { useEffect, useId, useRef, useState } from "react";
import { STATE_CODES, STATUSES } from "../lib/companies/types";
import { MAX_QUERY_LENGTH } from "../lib/search/limits";
import { buttonStyle, Results } from "./results";
import { useSearch } from "./use-search";

const PAGE_SIZE = 20;

const EXAMPLES = [
  ["Vasundhra Chemicals", "a name several companies share"],
  ["kaveria trading", "a spelling mistake"],
  ["Everline Foods", "an old name"],
  ["U24354DL2019PTC133291", "a company number"],
] as const;

interface SearchPageProps {
  initialText: string;
  initialState: string;
  initialStatus: string;
}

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
        className={`mt-1 h-12 w-full rounded-md border px-3 text-base ${value ? "border-accent bg-tint font-medium" : "border-edge bg-sheet"}`}
      >
        <option value="">{all}</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}

export function SearchPage({ initialText, initialState, initialStatus }: SearchPageProps) {
  const [text, setText] = useState(initialText);
  const [state, setState] = useState(initialState);
  const [status, setStatus] = useState(initialStatus);
  const [limit, setLimit] = useState(PAGE_SIZE);
  const input = useRef<HTMLInputElement>(null);
  const { view, retry } = useSearch({ text, state, status, limit });

  // Keep the address in step, so a search can be shared or reloaded.
  useEffect(() => {
    const query = text.trim();
    if (query.length > MAX_QUERY_LENGTH) return;
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (state) params.set("state", state);
    if (status) params.set("status", status);
    const timer = setTimeout(
      () => window.history.replaceState(null, "", params.size ? `?${params}` : window.location.pathname),
      300,
    );
    return () => clearTimeout(timer);
  }, [text, state, status]);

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
    phase === "done" && data
      ? data.total > 0
        ? `${data.total} found`
        : "No matches"
      : "";

  return (
    <main className="mx-auto w-full max-w-5xl px-4 pt-8 pb-16 md:px-8 md:pt-14">
      <h1 className="text-3xl leading-tight font-bold tracking-tight text-balance md:text-4xl">
        Find the right company
      </h1>
      <p className="mt-2 max-w-prose text-muted">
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
            className="h-14 w-full rounded-lg border-2 border-ink bg-sheet pr-20 pl-4 text-lg"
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
            options={Object.keys(STATE_CODES)}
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

      <p role="status" className="sr-only">
        {announcement}
      </p>

      <div className="mt-8" aria-busy={phase === "loading"}>
        {phase === "idle" && (
          <>
            <h2 className="font-semibold">Try one of these</h2>
            <ul className="mt-2 divide-y divide-line border-y border-line">
              {EXAMPLES.map(([example, what]) => (
                <li key={example}>
                  <button
                    type="button"
                    onClick={() => searchFor(example)}
                    className="flex min-h-12 w-full flex-wrap items-baseline gap-x-3 py-3 text-left hover:bg-tint"
                  >
                    <span className="font-medium text-accent underline underline-offset-4">{example}</span>
                    <span className="text-muted">{what}</span>
                  </button>
                </li>
              ))}
            </ul>
          </>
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
            <Results data={data} onClear={clearFilters} onMore={() => setLimit((n) => n + 40)} />
          </div>
        )}
      </div>
    </main>
  );
}
