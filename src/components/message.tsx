/** What the page says when there is no list to show. */
export function Message({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="rounded-md border border-line bg-sheet px-4 py-4 md:px-5">
      <h2 className="text-xl font-semibold break-words">{title}</h2>
      {children}
    </div>
  );
}
