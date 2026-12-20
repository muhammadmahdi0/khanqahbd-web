import Link from "next/link";
import { getCategory, getCategoryInfo } from "@/lib/api";
import { catTitle } from "@/lib/site";
import { AudioList, EmptyState, PageHead, Pagination } from "@/components/ui";
export const dynamic="force-dynamic";
export default async function Page({params,searchParams}:
  {params:Promise<{slug:string}>;searchParams:Promise<{page?:string}>}){
  const {slug}=await params; const sp=await searchParams;
  const p=Math.max(1,parseInt(sp.page??"1",10)||1);
  const [result,info]=await Promise.all([getCategory(slug,p),getCategoryInfo(slug)]);
  const c=catTitle(slug);
  return <div className="pt-3 md:pt-4">
    <PageHead title={info?.title||c.title} bn={c.bn}
      desc={result.total!==undefined?`${result.total} audios`:undefined}/>
    <div className="mb-6 flex justify-center gap-2">
      <span className="btn btn-teal">Audios{info?.audiosCount!==undefined?` (${info.audiosCount})`:""}</span>
      <Link href={`/selected-bayanaat/${slug}/clips/1`} className="btn btn-ghost">
        Clips{info?.clipsCount!==undefined?` (${info.clipsCount})`:""}</Link>
    </div>
    {result.items.length?<>
      <AudioList items={result.items}/>
      <Pagination page={p} lastPage={result.totalPages} base={`/selected-bayanaat/${slug}`} queryPage/>
    </>:<EmptyState bn="এখনো কোনো বয়ান পাওয়া যায়নি" originalPath={`/selected-bayanaat/${slug}`}/>}
  </div>;
}
