import type { ListResult } from "@/lib/api";
import { AudioList, EmptyState, PageHead, Pagination } from "./ui";
export function ListPage({title,bn,desc,result,page,base,query,originalPath,detailBase="/bayan",queryPage,children}:{
  title:string;bn?:string;desc?:string;result:ListResult;page:number;base:string;query?:string;
  originalPath?:string;detailBase?:string;queryPage?:boolean;children?:React.ReactNode}){
  const totalDesc = result.total!==undefined
    ? `${result.total.toLocaleString("en-US")} items${desc?` · ${desc}`:""}` : desc;
  return <div className="pt-4">
    <PageHead title={title} bn={bn} desc={totalDesc}/>
    {children}
    {result.items.length?<>
      <AudioList items={result.items} detailBase={detailBase}/>
      <Pagination page={page} lastPage={result.totalPages??result.lastPage} base={base} query={query} queryPage={queryPage}/>
    </>:<EmptyState bn="এখনো কোনো তথ্য পাওয়া যায়নি" originalPath={originalPath}/>}
  </div>;
}
export const pageNum=(p?:string[])=>Math.max(1,parseInt(p?.[0]??"1",10)||1);
