import { Download } from "lucide-react";
import { getCds } from "@/lib/api";
import { EmptyState, PageHead, Pagination, PlayButton } from "@/components/ui";
export const dynamic="force-dynamic";
export const metadata={title:"CDs"};
/* original route: cds/:category(/:page) */
export default async function Page({params}:{params:Promise<{rest?:string[]}>}){
  const {rest=[]}=await params;
  const category=rest[0]&&isNaN(Number(rest[0]))?rest[0]:"";
  const p=Math.max(1,parseInt(category?(rest[1]??"1"):(rest[0]??"1"),10)||1);
  const result=await getCds(category,p);
  const base=category?`/cds/${category}`:"/cds";
  return <div className="pt-3 md:pt-4">
    <PageHead title="CDs" bn="সিডি সংকলন"
      desc={result.total!==undefined?`${result.total} CDs`:undefined}/>
    {result.items.length?<>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {result.items.map(i=><div key={i.id} className="card flex h-full items-center gap-3 p-4">
          <PlayButton item={i} queue={result.items}/>
          <span className="min-w-0 flex-1">
            <span className="line-clamp-2 min-h-[2.7em] font-bold leading-snug" title={i.title}>{i.title}</span>
            <span className="text-xs" style={{color:"var(--muted)"}}>
              {[i.date?.slice(0,10),i.size,i.views&&`${i.views} views`].filter(Boolean).join(" · ")}</span>
          </span>
          {i.file&&<a href={i.file} download className="icon-btn" aria-label={`Download ${i.title}`}><Download size={16}/></a>}
        </div>)}
      </div>
      <Pagination page={p} lastPage={result.totalPages} base={base}/>
    </>:<EmptyState title="No CDs yet" bn="এখনো কোনো সিডি সংকলন নেই" originalPath="/cds"/>}
  </div>;
}
