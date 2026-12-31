import { STATE_CODES, STATUSES, type Company, type State } from "../src/lib/companies/types";

const SECTORS = [
  "Agro", "Chemicals", "Electricals", "Foods", "Healthcare", "Infra",
  "Logistics", "Packaging", "Software", "Steels", "Textiles", "Trading",
];
const STARTS = ["Ba", "Cha", "De", "Fal", "Gi", "Har", "In", "Ja", "Ka", "Lo", "Man", "Nil", "Or", "Par", "Ran", "Sah", "Ta", "Uda", "Vas", "Yash", "Zeph"];
const MIDDLES = ["ba", "chi", "da", "ga", "ji", "ka", "li", "ma", "na", "pu", "ra", "shi", "ta", "va", "ya"];
const ENDS = ["dhar", "field", "giri", "kash", "line", "mani", "nath", "peak", "pur", "raj", "tara", "vik", "wala", "yan"];
/** As in the real list: about 24 companies for each first word. */
const COMPANIES_PER_BRAND = 24;

/** The same numbers every time, so two runs measure the same list. */
export function seededRandom(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
  };
}

/** The real companies, then made-up ones in the same proportions until there are `size`. */
export function fakeCompanies(real: Company[], size: number): Company[] {
  const random = seededRandom(size);
  const pick = <T>(items: readonly T[]) => items[Math.floor(random() * items.length)]!;

  const brands = new Set<string>();
  while (brands.size < size / COMPANIES_PER_BRAND) {
    brands.add(pick(STARTS) + pick(MIDDLES) + (random() < 0.3 ? pick(MIDDLES) : "") + pick(ENDS));
  }
  const brandList = [...brands];
  const base = () => `${pick(brandList)} ${pick(SECTORS)}`;

  const all = real.slice(0, size);
  while (all.length < size) {
    const isPrivate = random() < 0.9;
    const state = pick(Object.keys(STATE_CODES) as State[]);
    const year = 1985 + Math.floor(random() * 40);
    const month = String(1 + Math.floor(random() * 12)).padStart(2, "0");
    const industry = 10000 + Math.floor(random() * 90000);
    const registration = String(200000 + all.length);
    all.push({
      companyNumber: `U${industry}${STATE_CODES[state]}${year}${isPrivate ? "PTC" : "PLC"}${registration}`,
      name: `${base()}${random() < 0.25 ? " India" : ""} ${isPrivate ? "Private Limited" : "Limited"}`,
      oldName: random() < 0.15 ? `${base()} ${random() < 0.5 ? "Pvt Ltd" : "Private Limited"}` : null,
      state,
      incorporated: `${year}-${month}-15`,
      status: random() < 0.6 ? "Active" : pick(STATUSES),
      paidUpCapitalInr: 100000 * (1 + Math.floor(random() * 500)),
    });
  }
  return all;
}
