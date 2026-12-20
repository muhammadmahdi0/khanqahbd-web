import Link from "next/link";
import { getCategory, getCategoryInfo } from "@/lib/api";
import { AudioList, EmptyState, PageHead, Pagination } from "@/components/ui";
export const dynamic="force-dynamic";
export default async function Page({searchParams}:{searchParams:Promise<{page?:string}>}){
  const sp=await searchParams; const p=Math.max(1,parseInt(sp.page??"1",10)||1);
  const [result,info]=await Promise.all([getCategory("urdu-bayan",p),getCategoryInfo("urdu-bayan")]);
  return <div className="pt-3 md:pt-4">
    <PageHead title={info?.title||"Urdu Bayan"} bn="উর্দু বয়ান"
      desc={result.total!==undefined?`${result.total} audios`:undefined}/>
    <div className="mb-6 flex justify-center gap-2">
      <span className="btn btn-teal">Audios{info?.audiosCount!==undefined?` (${info.audiosCount})`:""}</span>
      <Link href="/selected-bayanaat/urdu-bayan/clips/1" className="btn btn-ghost">
        Clips{info?.clipsCount!==undefined?` (${info.clipsCount})`:""}</Link>
    </div>
    {result.items.length?<>
      <AudioList items={result.items}/>
      <Pagination page={p} lastPage={result.totalPages} base="/selected-bayanaat/urdu-bayan" queryPage/>
    </>:<EmptyState bn="উর্দু বয়ান এখন লোড করা যাচ্ছে না" originalPath="/selected-bayanaat/urdu-bayan"/>}
  </div>;
}
