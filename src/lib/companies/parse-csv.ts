import { parse } from "csv-parse/sync";
import { STATE_CODES, STATUSES, type Company, type State, type Status } from "./types";

const COLUMNS = [
  "company_number",
  "name",
  "old_name",
  "state",
  "incorporated",
  "status",
  "paid_up_capital_inr",
] as const;

type Row = Record<(typeof COLUMNS)[number], string>;

// Listed/unlisted, industry, state code, year, private/public, registration number.
const COMPANY_NUMBER = /^[LU]\d{5}([A-Z]{2})(\d{4})(PTC|PLC)\d{6}$/;

function isRealDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  // JavaScript rolls 30 February into March, so check it survives a round trip.
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

function problemsIn(row: Row): string[] {
  const problems: string[] = [];
  for (const column of COLUMNS) {
    if (row[column] !== row[column].trim()) problems.push(`${column} has stray spaces`);
  }
  if (!row.name) problems.push("name is blank");
  if (!Object.hasOwn(STATE_CODES, row.state)) problems.push(`unknown state "${row.state}"`);
  if (!(STATUSES as readonly string[]).includes(row.status)) {
    problems.push(`unknown status "${row.status}"`);
  }
  if (!isRealDate(row.incorporated)) {
    problems.push(`incorporated is not a real date: "${row.incorporated}"`);
  }
  if (!/^\d+$/.test(row.paid_up_capital_inr) || !Number.isSafeInteger(+row.paid_up_capital_inr)) {
    problems.push(`paid_up_capital_inr is not a whole number: "${row.paid_up_capital_inr}"`);
  }

  const number = COMPANY_NUMBER.exec(row.company_number);
  if (!number) {
    problems.push(`company_number is malformed: "${row.company_number}"`);
    return problems;
  }
  // The number repeats three other columns, so a disagreement means one is wrong.
  const [, stateCode, year, kind] = number;
  if (Object.hasOwn(STATE_CODES, row.state) && STATE_CODES[row.state as State] !== stateCode) {
    problems.push(`state "${row.state}" disagrees with company_number (${stateCode})`);
  }
  if (!row.incorporated.startsWith(`${year}-`)) {
    problems.push(`incorporated "${row.incorporated}" disagrees with company_number (${year})`);
  }
  const nameKind = / Private Limited$/.test(row.name) ? "PTC" : / Limited$/.test(row.name) ? "PLC" : null;
  if (nameKind !== kind) {
    problems.push(`name "${row.name}" disagrees with company_number (${kind})`);
  }
  return problems;
}

/** Parses and checks the whole file. Throws one error listing every bad row. */
export function parseCompaniesCsv(csv: string): Company[] {
  const records = parse(csv, { bom: true, skip_empty_lines: true, info: true }) as unknown as {
    record: string[];
    info: { lines: number };
  }[];
  const [header, ...rows] = records;
  if (header?.record.join() !== COLUMNS.join()) {
    throw new Error(`companies.csv: header must be ${COLUMNS.join()}`);
  }
  if (rows.length === 0) throw new Error("companies.csv: no companies found");

  const problems: string[] = [];
  const seen = new Set<string>();
  const companies = rows.map(({ record, info }): Company => {
    const row = Object.fromEntries(COLUMNS.map((c, i) => [c, record[i] ?? ""])) as Row;
    const found = problemsIn(row);
    if (seen.has(row.company_number)) found.push(`duplicate company_number ${row.company_number}`);
    seen.add(row.company_number);
    problems.push(...found.map((p) => `line ${info.lines}: ${p}`));
    return {
      companyNumber: row.company_number,
      name: row.name,
      oldName: row.old_name || null,
      state: row.state as State,
      incorporated: row.incorporated,
      status: row.status as Status,
      paidUpCapitalInr: Number(row.paid_up_capital_inr),
    };
  });
  if (problems.length) throw new Error(`companies.csv is invalid:\n${problems.join("\n")}`);
  return companies;
}
