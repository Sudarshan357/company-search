import { STATE_CODES, STATUSES, type State, type Status } from "../companies/types";
import type { Filters } from "../search";
import { MAX_QUERY_LENGTH } from "../search/limits";

export const DEFAULT_LIMIT = 20;
export const MAX_LIMIT = 1000;

export interface SearchRequest {
  query: string;
  filters: Filters;
  limit: number;
}

/** A problem with what the caller sent. The message is safe to show people. */
export class RequestError extends Error {
  constructor(
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

export function parseSearchRequest(params: URLSearchParams): SearchRequest {
  const read = (name: string) => {
    const values = params.getAll(name);
    if (values.length > 1) throw new RequestError("repeated_parameter", `Send "${name}" only once.`);
    return values[0]?.trim() ?? "";
  };

  const query = read("q");
  if (query.length > MAX_QUERY_LENGTH) {
    throw new RequestError(
      "query_too_long",
      `That search is too long. Keep it under ${MAX_QUERY_LENGTH} characters.`,
    );
  }

  const state = read("state");
  if (state && !Object.hasOwn(STATE_CODES, state)) {
    throw new RequestError("unknown_state", "That state isn't in the list.");
  }
  const status = read("status");
  if (status && !(STATUSES as readonly string[]).includes(status)) {
    throw new RequestError("unknown_status", "That status isn't in the list.");
  }

  if (!query && !state && !status) {
    throw new RequestError("missing_query", "Enter a company name or number, or choose a filter.");
  }

  const limitText = read("limit");
  const limit = limitText ? Number(limitText) : DEFAULT_LIMIT;
  if (!Number.isInteger(limit) || limit < 1 || limit > MAX_LIMIT) {
    throw new RequestError("bad_limit", `"limit" must be a whole number from 1 to ${MAX_LIMIT}.`);
  }

  return {
    query,
    filters: {
      ...(state && { state: state as State }),
      ...(status && { status: status as Status }),
    },
    limit,
  };
}
