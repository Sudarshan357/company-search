/** 14200000 -> "₹1.42 crore", the way Indian readers say it. */
export function formatCapital(rupees: number): string {
  const short = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
  if (rupees >= 1_00_00_000) return `₹${short(rupees / 1_00_00_000)} crore`;
  if (rupees >= 1_00_000) return `₹${short(rupees / 1_00_000)} lakh`;
  return `₹${short(rupees)}`;
}

/** 1 -> "1 company", 5 -> "5 companies" */
export const countCompanies = (n: number) => `${n} ${n === 1 ? "company" : "companies"}`;
