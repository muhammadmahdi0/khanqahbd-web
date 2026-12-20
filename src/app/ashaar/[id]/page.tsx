import { getAshaar } from "@/lib/api";
import { AudioDetail } from "@/components/detail";
import { EmptyState } from "@/components/ui";
export const dynamic="force-dynamic";
export default async function Page({params}:{params:Promise<{id:string}>}){
  const {id}=await params; const item=await getAshaar(id);
  if(!item)return <div className="pt-3 md:pt-4"><EmptyState title="Kobita not loaded" bn="কবিতাটি এখন লোড করা যাচ্ছে না" originalPath={`/ashaar/${id}`}/></div>;
  return <AudioDetail item={item} backHref="/ashaars" backLabel="Kobita" sharePath={`/ashaar/${id}`}/>;
}
