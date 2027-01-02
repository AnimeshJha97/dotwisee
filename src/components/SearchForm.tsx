/** Search box that opens /posts with the words filled in. A plain form, so it works before any script loads. */
export function SearchForm({ count }: { count: number }) {
  return (
    <form action="/posts" role="search" className="flex w-full max-w-md items-center gap-2 rounded-full border border-[var(--line)] bg-white p-1.5 pl-5 shadow-sm focus-within:border-[var(--dw-blue)]">
      <label htmlFor="q" className="sr-only">Search the charts</label>
      <input
        id="q"
        name="q"
        type="search"
        placeholder={`Search ${count} charts: a country, a topic…`}
        className="min-w-0 flex-1 bg-transparent py-2 text-base outline-none placeholder:text-zinc-500"
      />
      <button type="submit" className="shrink-0 rounded-full bg-[var(--dw-blue-text)] px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110">
        Search
      </button>
    </form>
  );
}
