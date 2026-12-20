import { getBayan } from "@/lib/api";
import { AudioDetail } from "@/components/detail";
import { EmptyState } from "@/components/ui";
export const dynamic="force-dynamic";
export default async function Page({params}:{params:Promise<{id:string}>}){
  const {id}=await params; const item=await getBayan(id);
  if(!item)return <div className="pt-3 md:pt-4"><EmptyState title="Bayan not loaded" bn="বয়ানটি এখন লোড করা যাচ্ছে না" originalPath={`/bayan/${id}`}/></div>;
  return <AudioDetail item={item} backHref="/bayanaat/waiz/maulana-shah-abdul-mateen-sahib" backLabel="All Bayan" sharePath={`/bayan/${id}`}/>;
}
