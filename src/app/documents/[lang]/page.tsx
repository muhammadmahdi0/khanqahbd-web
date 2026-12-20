import Link from "next/link";
import { getDocuments } from "@/lib/api";
import { EmptyState, PageHead, Pagination, PosterGrid } from "@/components/ui";
export const dynamic="force-dynamic";
export default async function Page({params,searchParams}:
  {params:Promise<{lang:string}>;searchParams:Promise<{page?:string}>}){
  const {lang}=await params; const sp=await searchParams;
  const p=Math.max(1,parseInt(sp.page??"1",10)||1);
  const result=await getDocuments(lang,p);
  const label=lang[0].toUpperCase()+lang.slice(1);
  return <div className="pt-3 md:pt-4">
    <PageHead title={`${label} Posters`} bn="পোস্টার ও মালফুজাত"
      desc={result.total!==undefined?`${result.total} posters & documents`:undefined}/>
    <div className="mb-6 flex justify-center gap-2">
      {["bangla","urdu","english"].map(l=>
        <Link key={l} href={`/documents/${l}`} className={`btn capitalize ${l===lang?"btn-teal":"btn-ghost"}`}>{l}</Link>)}
    </div>
    {result.items.length?<>
      <PosterGrid items={result.items}/>
      <Pagination page={p} lastPage={result.totalPages} base={`/documents/${lang}`} queryPage/>
    </>:<EmptyState bn="পোস্টার এখন লোড করা যাচ্ছে না" originalPath={`/documents/${lang}`}/>}
  </div>;
}
