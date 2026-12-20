import Link from "next/link";
import Image from "next/image";
import { getSelectedList } from "@/lib/api";
import { EmptyState, PageHead, Pagination } from "@/components/ui";
import { pageNum } from "@/components/list-page";
export const dynamic="force-dynamic";
export const metadata={title:"Selected Bayanaat"};
export default async function Page({params}:{params:Promise<{page?:string[]}>}){
  const {page}=await params; const p=pageNum(page);
  const result=await getSelectedList(p);
  return <div className="pt-3 md:pt-4">
    <PageHead title="Selected Bayanaat" bn="নির্বাচিত বয়ানসমূহ"
      desc={result.total!==undefined?`${result.total} collections`:undefined}/>
    {result.items.length?<>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {result.items.map(i=><Link key={i.slug||i.id} href={`/selected-bayanaat/${i.slug||i.id}`}
          className="card group flex h-full flex-col overflow-hidden transition hover:-translate-y-1">
          <div className="relative aspect-[16/10] flex-none" style={{background:"linear-gradient(160deg,#1d344c,#132232)"}}>
            {i.image&&<Image src={i.image} alt={i.title} fill sizes="(max-width:640px)50vw,300px" className="object-cover"/>}
          </div>
          <div className="flex flex-1 flex-col p-3"><p className="line-clamp-2 min-h-11 font-bold leading-snug">{i.title}</p>
            {i.count!==undefined&&<p className="mt-auto pt-1 text-xs" style={{color:"var(--muted)"}}>{i.count} audios</p>}</div>
        </Link>)}
      </div>
      <Pagination page={p} lastPage={result.totalPages} base="/selected-bayanaat-list"/>
    </>:<EmptyState title="No collections yet" bn="এখনো কোনো নির্বাচিত সংকলন নেই" originalPath="/selected-bayanaat-list"/>}
  </div>;
}
