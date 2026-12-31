"use client";

import { useRef } from "react";
import { announce } from "../lib/announce";
import type { Company } from "../lib/companies/types";
import { countCompanies } from "../lib/format";
import { clearSaved, removeSaved, SAVE_FAILED } from "../lib/saved";
import { buttonStyle } from "./button-style";
import { CompanyList } from "./company-list";
import { Message } from "./message";
import { useSaved } from "./use-saved";

/** `all` is every company, because only this browser knows which ones are saved. */
export function SavedCompanies({ all }: { all: readonly Company[] }) {
  const numbers = useSaved();
  const area = useRef<HTMLDivElement>(null);

  /** The pressed button goes away, so the keyboard moves to the next one, or to the top of the list. */
  function moveFocus(index: number) {
    requestAnimationFrame(() => {
      const buttons = area.current?.querySelectorAll<HTMLElement>("[data-remove]") ?? [];
      (buttons[Math.min(index, buttons.length - 1)] ?? area.current)?.focus();
    });
  }

  const byNumber = new Map(all.map((c) => [c.companyNumber, c]));
  const companies = (numbers ?? []).flatMap((n) => byNumber.get(n) ?? []);

  return (
    <div ref={area} tabIndex={-1} className="mt-4 focus-visible:outline-none">
      {numbers && companies.length === 0 && (
        <Message title="No saved companies yet. Use the bookmark on any company to keep it here." />
      )}
      {companies.length > 0 && (
        <>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <p className="font-semibold">{countCompanies(companies.length)}</p>
            <button
              type="button"
              className={buttonStyle}
              onClick={() => {
                if (!window.confirm(`Remove all ${companies.length} from your saved companies?`)) return;
                if (!clearSaved()) return announce(SAVE_FAILED);
                announce("All saved companies removed");
                moveFocus(0);
              }}
            >
              Clear all
            </button>
          </div>
          <CompanyList
            companies={companies.map((company) => ({ company, viaOldName: false }))}
            onRemove={(company) => {
              const index = companies.indexOf(company);
              if (!removeSaved(company.companyNumber)) return announce(SAVE_FAILED);
              announce(`Removed ${company.name}`);
              moveFocus(index);
            }}
          />
        </>
      )}
    </div>
  );
}
