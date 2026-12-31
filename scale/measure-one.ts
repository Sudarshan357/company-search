import { readFileSync } from "node:fs";
import type { Company } from "../src/lib/companies/types";
import { createSearch } from "../src/lib/search";
import { seededRandom } from "./fake-companies";

// Started by scale/run.ts in a fresh process for each size, so nothing is shared or warmed up.
const [file, secondsText] = process.argv.slice(2);
const MB = 1024 * 1024;
const heap = () => {
  global.gc!();
  return process.memoryUsage().heapUsed / MB;
};

const before = heap();
const started = performance.now();
const companies = JSON.parse(readFileSync(file!, "utf8")) as Company[];
const search = createSearch(companies);
const loadMs = performance.now() - started;
const dataMb = heap() - before;

const PER_KIND = 20;
const random = seededRandom(7);
const some = () => companies[Math.floor(random() * companies.length)]!;
const renamed = companies.filter((c) => c.oldName);
const base = (c: Company) => c.name.replace(/( Private)? Limited$/, "");
const KINDS: Record<string, () => string> = {
  "full name": () => some().name,
  "name without ending": () => base(some()),
  "old name": () => renamed[Math.floor(random() * renamed.length)]!.oldName!,
  "company number": () => some().companyNumber,
  "first word": () => base(some()).split(" ")[0]!,
  "common word": () => base(some()).split(" ")[1]!,
  "half typed": () => base(some()).slice(0, 5),
  typo: () => base(some()).replace(/^(..)./, "$1"),
  "extra words": () => `M/s ${base(some())}`,
  "name in state": () => {
    const c = some();
    return `${base(c)} in ${c.state}`;
  },
  "not listed": () => `Zomato ${base(some()).split(" ")[1]}`,
};
// Taken in turns, so every kind is measured equally if time runs out.
const queries = Array.from({ length: PER_KIND }, () =>
  Object.entries(KINDS).map(([kind, make]) => ({ kind, query: make() })),
).flat();

const seconds = Number(secondsText);
const times: { kind: string; ms: number }[] = [];
if (seconds > 0) {
  for (const { query } of queries.slice(0, 11)) search(query); // warm up
  const end = performance.now() + seconds * 1000;
  for (const { kind, query } of queries) {
    if (performance.now() > end) break;
    const start = performance.now();
    search(query);
    times.push({ kind, ms: performance.now() - start });
  }
}
console.log(JSON.stringify({ loadMs, dataMb, rssMb: process.memoryUsage().rss / MB, planned: queries.length, times }));
