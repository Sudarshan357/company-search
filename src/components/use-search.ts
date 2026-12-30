"use client";

import { useEffect, useState } from "react";
import type { ErrorResponse, SearchResponse } from "../lib/api/search-response";
import { MAX_QUERY_LENGTH } from "../lib/search/limits";

const TYPING_PAUSE_MS = 200;
const TIMEOUT_MS = 10_000;

export interface SearchInput {
  text: string;
  state: string;
  status: string;
  limit: number;
}

export interface SearchView {
  phase: "idle" | "loading" | "done" | "error" | "too_long";
  /** Kept while the next search loads, so the page does not flicker. */
  data: SearchResponse | null;
  errorMessage: string | null;
}

const IDLE: SearchView = { phase: "idle", data: null, errorMessage: null };

export function useSearch({ text, state, status, limit }: SearchInput) {
  const [view, setView] = useState<SearchView>(IDLE);
  const [attempt, setAttempt] = useState(0);
  const query = text.trim();

  useEffect(() => {
    if (!query) return setView(IDLE);
    if (query.length > MAX_QUERY_LENGTH) return setView({ ...IDLE, phase: "too_long" });

    const abort = new AbortController();
    let timeout: ReturnType<typeof setTimeout> | undefined;
    setView((v) => ({ phase: "loading", data: v.data, errorMessage: null }));

    async function run() {
      let timedOut = false;
      timeout = setTimeout(() => {
        timedOut = true;
        abort.abort();
      }, TIMEOUT_MS);
      try {
        const params = new URLSearchParams({ q: query, limit: String(limit) });
        if (state) params.set("state", state);
        if (status) params.set("status", status);
        const response = await fetch(`/api/search?${params}`, { signal: abort.signal });
        const body = (await response.json()) as SearchResponse | ErrorResponse;
        if (abort.signal.aborted) return;
        if ("error" in body) return setView({ ...IDLE, phase: "error", errorMessage: body.error.message });
        setView({ phase: "done", data: body, errorMessage: null });
      } catch {
        // Aborted because a newer search replaced this one: nothing to report.
        if (abort.signal.aborted && !timedOut) return;
        setView({
          ...IDLE,
          phase: "error",
          errorMessage: navigator.onLine
            ? "The search didn’t go through. Please try again."
            : "You seem to be offline. Check your connection and try again.",
        });
      } finally {
        clearTimeout(timeout);
      }
    }

    const pause = setTimeout(run, TYPING_PAUSE_MS);
    return () => {
      clearTimeout(pause);
      clearTimeout(timeout);
      abort.abort();
    };
  }, [query, state, status, limit, attempt]);

  return { view, retry: () => setAttempt((n) => n + 1) };
}
