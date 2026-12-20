import Link from "next/link";
import { getCategoryInfo, getClips } from "@/lib/api";
import { ClipGrid, EmptyState, PageHead, Pagination } from "@/components/ui";
export const dynamic="force-dynamic";
export default async function Page({params}:{params:Promise<{page:string}>}){
  const {page}=await params; const p=Math.max(1,parseInt(page,10)||1);
  const [result,info]=await Promise.all([getClips("urdu-bayan",p),getCategoryInfo("urdu-bayan")]);
  return <div className="pt-3 md:pt-4">
    <PageHead title="Urdu Bayan Clips" bn="উর্দু বয়ান ক্লিপ"
      desc={result.total!==undefined?`${result.total} clips`:undefined}/>
    <div className="mb-6 flex justify-center gap-2">
      <Link href="/selected-bayanaat/urdu-bayan" className="btn btn-ghost">
        Audios{info?.audiosCount!==undefined?` (${info.audiosCount})`:""}</Link>
      <span className="btn btn-teal">Clips{info?.clipsCount!==undefined?` (${info.clipsCount})`:""}</span>
    </div>
    {result.items.length?<>
      <ClipGrid items={result.items}/>
      <Pagination page={p} lastPage={result.totalPages} base="/selected-bayanaat/urdu-bayan/clips" alwaysPage/>
    </>:<EmptyState bn="ক্লিপ এখন লোড করা যাচ্ছে না" originalPath="/selected-bayanaat/urdu-bayan/clips/1"/>}
  </div>;
}
