import { getCategory, getCategoryInfo } from "@/lib/api";
import { catTitle } from "@/lib/site";
import { ListPage, pageNum } from "@/components/list-page";
export const dynamic="force-dynamic";
export default async function Page({params}:{params:Promise<{slug:string;page?:string[]}>}){
  const {slug,page}=await params; const p=pageNum(page); const c=catTitle(slug);
  const [result,info]=await Promise.all([getCategory(slug,p),getCategoryInfo(slug)]);
  return <ListPage title={info?.title||c.title} bn={c.bn} desc={c.desc} result={result} page={p}
    base={`/bayanaat/category/${slug}`} originalPath={`/bayanaat/category/${slug}`}/>;
}
