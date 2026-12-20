import { searchBayan } from "@/lib/api";
import { ListPage, pageNum } from "@/components/list-page";
export const dynamic="force-dynamic";
export const metadata={title:"Search Bayan"};
export default async function Page({params,searchParams}:{params:Promise<{page?:string[]}>;searchParams:Promise<{q?:string}>}){
  const {page}=await params; const {q=""}=await searchParams; const p=pageNum(page);
  const result=await searchBayan(q,p);
  return <ListPage title={q?`Search: ${q}`:"Search Bayan"} bn="বয়ান খুঁজুন"
    desc={q?"ID · Date · Title · Size · Download":"Type a title in the search box above."}
    result={result} page={p} base="/search" query={q?`?q=${encodeURIComponent(q)}`:""}
    originalPath={q?`/search?q=${encodeURIComponent(q)}`:"/search"}/>;
}
