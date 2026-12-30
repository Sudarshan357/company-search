// Turns companies.csv into the JSON the app bundles. A bad row stops the build.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";

try {
  const companies = parseCompaniesCsv(readFileSync("companies.csv", "utf8"));
  mkdirSync("src/data", { recursive: true });
  writeFileSync("src/data/companies.json", JSON.stringify(companies));
  console.log(`Checked ${companies.length} companies and wrote src/data/companies.json`);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
