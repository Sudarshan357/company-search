/** 14200000 -> "₹1.42 crore", the way Indian readers say it. */
export function formatCapital(rupees: number): string {
  const short = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
  if (rupees >= 1_00_00_000) return `₹${short(rupees / 1_00_00_000)} crore`;
  if (rupees >= 1_00_000) return `₹${short(rupees / 1_00_000)} lakh`;
  return `₹${short(rupees)}`;
}

/** 14200000 -> "₹1,42,00,000" */
export const formatRupees = (rupees: number) => `₹${rupees.toLocaleString("en-IN")}`;

/** "2019-01-15" -> "15 January 2019" */
export const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2019-01-05" -> "5 Jan 2019". Written out, because browsers disagree on "Sep" and "Sept". */
export function formatShortDate(date: string): string {
  const [year, month, day] = date.split("-");
  return `${Number(day)} ${MONTHS[Number(month) - 1]} ${year}`;
}

/** 1 -> "1 company", 5 -> "5 companies" */
export const countCompanies = (n: number) => `${n} ${n === 1 ? "company" : "companies"}`;
