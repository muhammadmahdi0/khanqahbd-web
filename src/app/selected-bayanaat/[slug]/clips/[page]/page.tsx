import Link from "next/link";
import { getCategoryInfo, getClips } from "@/lib/api";
import { catTitle } from "@/lib/site";
import { ClipGrid, EmptyState, PageHead, Pagination } from "@/components/ui";
export const dynamic="force-dynamic";
export default async function Page({params}:{params:Promise<{slug:string;page:string}>}){
  const {slug,page}=await params; const p=Math.max(1,parseInt(page,10)||1);
  const [result,info]=await Promise.all([getClips(slug,p),getCategoryInfo(slug)]);
  return <div className="pt-3 md:pt-4">
    <PageHead title={`${info?.title||catTitle(slug).title} Clips`} bn="ভিডিও ক্লিপ"
      desc={result.total!==undefined?`${result.total} clips`:undefined}/>
    <div className="mb-6 flex justify-center gap-2">
      <Link href={`/selected-bayanaat/${slug}`} className="btn btn-ghost">
        Audios{info?.audiosCount!==undefined?` (${info.audiosCount})`:""}</Link>
      <span className="btn btn-teal">Clips{info?.clipsCount!==undefined?` (${info.clipsCount})`:""}</span>
    </div>
    {result.items.length?<>
      <ClipGrid items={result.items}/>
      <Pagination page={p} lastPage={result.totalPages} base={`/selected-bayanaat/${slug}/clips`} alwaysPage/>
    </>:<EmptyState bn="ক্লিপ এখন লোড করা যাচ্ছে না" originalPath={`/selected-bayanaat/${slug}/clips/1`}/>}
  </div>;
}
