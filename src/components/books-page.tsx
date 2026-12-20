import Link from "next/link";
import { getBookFilters, getBooks } from "@/lib/api";
import { BookGrid, EmptyState, PageHead, Pagination } from "./ui";

export async function BooksPage({slug,page,q,series=""}:{slug:string;page:number;q:string;series?:string}){
  const [result,filters]=await Promise.all([getBooks(slug,page,q,series),getBookFilters()]);
  const base=series?`/books/series/${series}/category/${slug}`:`/books/category/${slug}`;
  const langLabel=filters.categories.find(c=>c.slug===slug)?.name
    ?? slug.split("-").map(w=>w[0]?.toUpperCase()+w.slice(1)).join(" ");
  const seriesLabel=filters.series.find(s=>s.slug===series)?.name;
  return <div className="pt-4">
    <PageHead title={seriesLabel?`${seriesLabel} — ${langLabel}`:langLabel} bn="কিতাব"
      desc={result.total!==undefined?`${result.total} books — read or download PDF`:"Read or download PDF"}/>
    <div className="card mb-5 grid gap-4 p-4 md:mb-6 md:gap-5 md:p-5 lg:grid-cols-3">
      <div>
        <p className="mb-1.5 text-xs font-extrabold uppercase tracking-widest" style={{color:"var(--muted)"}}>Language</p>
        <div className="flex flex-wrap gap-2">{filters.categories.map(c=>
          <Link key={c.slug} href={series?`/books/series/${series}/category/${c.slug}/1`:`/books/category/${c.slug}`}
            className={`btn !py-2 text-xs ${c.slug===slug?"btn-teal":"btn-ghost"}`}>
            {c.name.replace(/ Books$/,"")}{c.itemsCount!==undefined?` (${c.itemsCount})`:""}</Link>)}</div>
      </div>
      <div>
        <p className="mb-1.5 text-xs font-extrabold uppercase tracking-widest" style={{color:"var(--muted)"}}>Series</p>
        <div className="flex flex-wrap gap-2">
          <Link href={`/books/category/${slug}`} className={`btn !py-2 text-xs ${!series?"btn-teal":"btn-ghost"}`}>All Series</Link>
          {filters.series.map(s=>
            <Link key={s.slug} href={`/books/series/${s.slug}/category/${slug}/1`}
              className={`btn !py-2 text-xs ${s.slug===series?"btn-teal":"btn-ghost"}`}>
              {s.name}{s.itemsCount!==undefined?` (${s.itemsCount})`:""}</Link>)}
        </div>
      </div>
      <form action={base} method="get" role="search">
        <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-widest" style={{color:"var(--muted)"}} htmlFor="bq">Search Books</label>
        <div className="flex gap-2">
          <input id="bq" name="q" defaultValue={q} placeholder="Book title…"
            className="min-w-0 flex-1 rounded-full border px-4 py-2.5 text-sm outline-none"
            style={{borderColor:"var(--border)",background:"var(--surface)"}}/>
          <button className="btn btn-teal !px-4">Search</button>
        </div>
        {q&&<Link href={base} className="mt-2 inline-block text-xs font-bold hover:text-[var(--gold)]">Clear search “{q}”</Link>}
      </form>
    </div>
    {result.items.length?<>
      <BookGrid items={result.items}/>
      <Pagination page={page} lastPage={result.totalPages} base={base} alwaysPage={!!series}
        query={q?`?q=${encodeURIComponent(q)}`:""}/>
    </>:<EmptyState title="No books found" bn="কোনো কিতাব পাওয়া যায়নি" originalPath={`/books/category/${slug}`}/>}
  </div>;
}
