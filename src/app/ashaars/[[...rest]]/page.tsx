import Link from "next/link";
import { getAshaarFilters, getAshaars } from "@/lib/api";
import { AudioList, EmptyState, PageHead, Pagination } from "@/components/ui";
export const dynamic="force-dynamic";
export const metadata={title:"Kobita / Ashaar"};
/* routes: /ashaars · /ashaars/{page} · /ashaars/voice/{voice}/{page}
   · /ashaars/poet/{poet}/{page} · /ashaars/category/{cat}/{page}/q/{term}
   · filter form via ?q=&voice=&poet=&category= */
export default async function Page({params,searchParams}:
  {params:Promise<{rest?:string[]}>;
   searchParams:Promise<{q?:string;voice?:string;category?:string;poet?:string}>}){
  const {rest=[]}=await params; const sp=await searchParams;
  let voice=sp.voice, poet=sp.poet, category=sp.category, q=sp.q??"", page=1, pathBase="";
  if(rest[0]==="voice"){voice=rest[1];page=parseInt(rest[2]??"1",10)||1;pathBase=`/ashaars/voice/${voice}`;}
  else if(rest[0]==="poet"){poet=rest[1];page=parseInt(rest[2]??"1",10)||1;pathBase=`/ashaars/poet/${poet}`;}
  else if(rest[0]==="category"){category=rest[1];page=parseInt(rest[2]??"1",10)||1;
    if(rest[3]==="q")q=decodeURIComponent(rest[4]??"");pathBase=`/ashaars/category/${category}`;}
  else if(rest[0])page=parseInt(rest[0],10)||1;
  const [result,filters]=await Promise.all([
    getAshaars({q,voice,category,poet,page}), getAshaarFilters()]);
  const queryParts=[q&&`q=${encodeURIComponent(q)}`,voice&&`voice=${voice}`,
    poet&&`poet=${poet}`,category&&`category=${category}`].filter(Boolean).join("&");
  const selCls="w-full rounded-full border px-4 py-2.5 text-sm outline-none";
  const selStyle={borderColor:"var(--border)",background:"var(--surface)"};
  const labelCls="mb-1.5 block text-xs font-extrabold uppercase tracking-widest";
  return <div className="pt-3 md:pt-4">
    <PageHead title="Kobita / Ashaar" bn="কবিতা ও আশআর"
      desc={result.total!==undefined?`${result.total} kobita — Hamd, Naat and Ashaar`
        :"Hamd, Naat and Ashaar — search by title, voice, poet or language"}/>
    <form action="/ashaars" method="get" className="card mb-5 grid gap-3 p-4 md:mb-6 md:gap-4 md:p-5 md:grid-cols-2 lg:grid-cols-4">
      <div>
        <label className={labelCls} style={{color:"var(--muted)"}} htmlFor="kq">Search Term</label>
        <input id="kq" name="q" defaultValue={q} placeholder="Kobita title…"
          className={selCls} style={selStyle}/>
      </div>
      <div>
        <label className={labelCls} style={{color:"var(--muted)"}} htmlFor="kvoice">Select Voice</label>
        <select id="kvoice" name="voice" defaultValue={voice??""} className={selCls} style={selStyle}>
          <option value="">All Voices</option>
          {filters.voices.map(v=><option key={v.slug} value={v.slug}>
            {v.name}{v.itemsCount!==undefined?` (${v.itemsCount})`:""}</option>)}
        </select>
      </div>
      <div>
        <label className={labelCls} style={{color:"var(--muted)"}} htmlFor="kcat">Select Category</label>
        <select id="kcat" name="category" defaultValue={category??""} className={selCls} style={selStyle}>
          <option value="">All Categories</option>
          {filters.categories.map(c=><option key={c.slug} value={c.slug}>
            {c.name}{c.itemsCount!==undefined?` (${c.itemsCount})`:""}</option>)}
        </select>
      </div>
      <div>
        <label className={labelCls} style={{color:"var(--muted)"}} htmlFor="kpoet">Select Poet</label>
        <select id="kpoet" name="poet" defaultValue={poet??""} className={selCls} style={selStyle}>
          <option value="">All Poets</option>
          {filters.poets.map(p=><option key={p.slug} value={p.slug}>
            {p.name}{p.itemsCount!==undefined?` (${p.itemsCount})`:""}</option>)}
        </select>
      </div>
      <div className="flex flex-wrap items-center gap-2 md:col-span-2 lg:col-span-4">
        <button className="btn btn-teal !px-6">Search</button>
        {(q||voice||poet||category)&&
          <Link href="/ashaars" className="btn btn-ghost !px-5">Clear Filters</Link>}
      </div>
    </form>
    {result.items.length?<>
      <AudioList items={result.items} detailBase="/ashaar"/>
      {pathBase
        ? <Pagination page={page} lastPage={result.totalPages} base={pathBase} alwaysPage
            query={category&&q?`/q/${encodeURIComponent(q)}`:""}/>
        : <Pagination page={page} lastPage={result.totalPages} base="/ashaars"
            query={queryParts?`?${queryParts}`:""}/>}
    </>:<EmptyState title="No kobita found" bn="কোনো কবিতা পাওয়া যায়নি — অন্য শব্দে খুঁজে দেখুন" originalPath="/ashaars"/>}
  </div>;
}
