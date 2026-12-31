/** What the page says when there is no list to show. */
export function Message({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="rounded-card border border-line bg-sheet px-4 py-8 text-center md:px-6 md:py-11">
      <svg aria-hidden viewBox="0 0 24 24" className="mx-auto size-11.5 fill-none stroke-accent stroke-2">
        <circle cx="10" cy="10" r="6.5" />
        <path d="m15 15 6 6" strokeLinecap="round" />
      </svg>
      <h2 className="mt-2.5 mb-1 text-[1.375rem] leading-tight font-semibold break-words md:text-[1.625rem]">
        {title}
      </h2>
      {children}
    </div>
  );
}
