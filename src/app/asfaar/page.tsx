import { getAsfaars } from "@/lib/api";
import { PageHead, Pagination } from "@/components/ui";
import { SafarList } from "@/components/home";
export const dynamic="force-dynamic";
export const metadata={title:"Deeni Safar"};
export default async function Page({searchParams}:{searchParams:Promise<{page?:string}>}){
  const sp=await searchParams; const p=Math.max(1,parseInt(sp.page??"1",10)||1);
  const result=await getAsfaars(p);
  const items=result.items.filter(i=>i.slug).map(i=>({title:i.title,slug:i.slug!,audiosCount:i.count}));
  return <div className="pt-3 md:pt-4">
    <PageHead title="Deeni Safar" bn="দ্বীনি সফর"
      desc={result.total!==undefined?`${result.total} safar collections — Umra, Hajj and journeys`
        :"Safar lectures — Umra, Hajj and journeys within Bangladesh"}/>
    <SafarList items={items.length?items:undefined}/>
    <Pagination page={p} lastPage={result.totalPages} base="/asfaar" queryPage/>
  </div>;
}
