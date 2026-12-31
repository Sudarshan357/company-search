"use client";

import { useState } from "react";
import { aToZ } from "../lib/companies/a-to-z";
import type { Company } from "../lib/companies/types";
import { CompanyList } from "./company-list";

const MORE_STEP = 40;

// Kept outside the page, so coming back from a company shows the same rows at once.
let everything: Company[] | null = null;
let lastShown = 0;

/** A separate file that only downloads when someone asks for more. */
async function loadEverything(): Promise<Company[]> {
  everything ??= aToZ((await import("../data/companies.json")).default as Company[]);
  return everything;
}

/** Every company from A to Z. The page arrives with the first few. */
export function AllCompanies({ first, total }: { first: Company[]; total: number }) {
  const [shown, setShown] = useState(everything ? lastShown : first.length);
  const [phase, setPhase] = useState<"ready" | "loading" | "failed">("ready");
  const companies = everything ? everything.slice(0, shown) : first;

  async function showMore() {
    setPhase("loading");
    try {
      await loadEverything();
      lastShown = Math.min(total, shown + MORE_STEP);
      setShown(lastShown);
      setPhase("ready");
    } catch {
      setPhase("failed");
    }
  }

  return (
    <CompanyList
      companies={companies.map((company) => ({ company, viaOldName: false }))}
      footer={
        shown < total && (
          <div className="border-t border-line text-center">
            <button
              type="button"
              onClick={showMore}
              // A head start, so the click itself feels instant.
              onPointerEnter={() => void loadEverything().catch(() => {})}
              className="min-h-13 w-full rounded-b-card px-4 font-semibold text-accent hover:bg-hover focus-visible:-outline-offset-3"
            >
              Show more
              <span className="sr-only">
                . Showing {shown} of {total}
              </span>
            </button>
            <p role="status" className={phase === "failed" ? "px-4 pb-3" : "sr-only"}>
              {phase === "failed" && "The rest didn’t load. Check your connection and try again."}
            </p>
          </div>
        )
      }
    />
  );
}
