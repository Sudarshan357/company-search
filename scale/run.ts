import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { buildSync } from "esbuild";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { fakeCompanies } from "./fake-companies";

// npm run scale                 600, 10,000 and 100,000 companies
// npm run scale -- 2000 5000    other sizes
// The fake companies go to a temporary folder outside the project and are deleted at the end.

const SECONDS_PER_SIZE = 240;
const LOADS = 3;

interface Result {
  loadMs: number;
  dataMb: number;
  rssMb: number;
  planned: number;
  times: { kind: string; ms: number }[];
}

const given = process.argv.slice(2).map(Number);
const sizes = given.length > 0 ? given : [600, 10_000, 100_000];
const real = parseCompaniesCsv(readFileSync("companies.csv", "utf8"));
const folder = mkdtempSync(join(tmpdir(), "company-search-scale-"));

const at = (values: number[], share: number) =>
  [...values].sort((a, b) => a - b)[Math.max(0, Math.ceil(values.length * share) - 1)] ?? NaN;
const show = (n: number) => (n < 10 ? n.toFixed(1) : Math.round(n).toLocaleString("en-US"));

try {
  // Compiled first, like the live site. Run through tsx, the same code is noticeably slower.
  const script = join(folder, "measure-one.mjs");
  buildSync({ entryPoints: ["scale/measure-one.ts"], outfile: script, bundle: true, platform: "node", format: "esm" });
  for (const size of sizes) {
    const file = join(folder, `${size}.json`);
    writeFileSync(file, JSON.stringify(fakeCompanies(real, size)));
    const measure = (seconds: number): Result =>
      JSON.parse(
        execFileSync(
          process.execPath,
          ["--expose-gc", script, file, String(seconds)],
          { encoding: "utf8" },
        ),
      );
    const loads = Array.from({ length: LOADS }, () => measure(0));
    const { times, planned } = measure(SECONDS_PER_SIZE);
    const all = times.map((t) => t.ms);

    console.log(`\n${size.toLocaleString("en-US")} companies (${show(statSync(file).size / 1024 / 1024)} MB of JSON)`);
    console.log(`  load      ${show(at(loads.map((l) => l.loadMs), 0.5))} ms`);
    console.log(`  memory    ${show(at(loads.map((l) => l.dataMb), 0.5))} MB for the data, ${show(at(loads.map((l) => l.rssMb), 0.5))} MB for the whole process`);
    console.log(`  search    median ${show(at(all, 0.5))} ms, p95 ${show(at(all, 0.95))} ms, slowest ${show(Math.max(...all))} ms`);
    console.log(`            ${all.length} of ${planned} searches${all.length < planned ? ", stopped at the time limit" : ""}`);
    for (const kind of new Set(times.map((t) => t.kind))) {
      const own = times.filter((t) => t.kind === kind).map((t) => t.ms);
      console.log(`            ${kind.padEnd(20)} median ${show(at(own, 0.5))} ms, slowest ${show(Math.max(...own))} ms`);
    }
  }
} finally {
  rmSync(folder, { recursive: true, force: true });
}
