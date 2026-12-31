/** The light blue top of every page that is not the search itself. */
export function PageTop({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-band">
      <div className="mx-auto w-full max-w-[79rem] px-4 pt-2 pb-6 md:px-8 md:pt-4 md:pb-8">{children}</div>
    </div>
  );
}

export const titleStyle =
  "text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.015em] text-balance break-words md:text-[2.375rem]";
