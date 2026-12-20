import { getCategoryInfo, getClips } from "@/lib/api";
import { catTitle } from "@/lib/site";
import { ClipGrid, EmptyState, PageHead, Pagination } from "@/components/ui";
import { pageNum } from "@/components/list-page";
export const dynamic="force-dynamic";
export default async function Page({params}:{params:Promise<{slug:string;page?:string[]}>}){
  const {slug,page}=await params; const p=pageNum(page);
  const [result,info]=await Promise.all([getClips(slug,p),getCategoryInfo(slug)]);
  return <div className="pt-3 md:pt-4">
    <PageHead title={info?.title||(slug==="mp4-clips"?"Mp4 Clips":catTitle(slug).title)} bn="ভিডিও ক্লিপ"
      desc={result.total!==undefined?`${result.total} clips`:undefined}/>
    {result.items.length?<>
      <ClipGrid items={result.items}/>
      <Pagination page={p} lastPage={result.totalPages} base={`/clips/category/${slug}`}/>
    </>:<EmptyState bn="এখনো কোনো ক্লিপ পাওয়া যায়নি" originalPath={`/clips/category/${slug}`}/>}
  </div>;
}
