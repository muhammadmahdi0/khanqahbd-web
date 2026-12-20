import { getAllBayan, getWaiz } from "@/lib/api";
import { SITE } from "@/lib/site";
import { ListPage } from "@/components/list-page";
export const dynamic="force-dynamic";
export default async function Page({params,searchParams}:
  {params:Promise<{slug:string}>;searchParams:Promise<{page?:string}>}){
  const {slug}=await params; const sp=await searchParams;
  const p=Math.max(1,parseInt(sp.page??"1",10)||1);
  const [result,waiz]=await Promise.all([getAllBayan(slug,p),getWaiz(slug)]);
  return <ListPage title={waiz?.title||"All Bayan"} bn="সকল বয়ান" desc={SITE.hazrat}
    result={result} page={p} base={`/bayanaat/waiz/${slug}`} queryPage
    originalPath={`/bayanaat/waiz/${slug}`}/>;
}
