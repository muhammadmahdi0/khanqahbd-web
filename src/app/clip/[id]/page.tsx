import Link from "next/link";
import { Download, Eye, HardDrive } from "lucide-react";
import { getClip } from "@/lib/api";
import { EmptyState, ShareButton } from "@/components/ui";
export const dynamic="force-dynamic";
export default async function Page({params}:{params:Promise<{id:string}>}){
  const {id}=await params; const item=await getClip(id);
  if(!item||!item.file)return <div className="pt-3 md:pt-4"><EmptyState title="Clip not loaded" bn="ক্লিপটি এখন লোড করা যাচ্ছে না" originalPath={`/clip/${id}`}/></div>;
  return <div className="mx-auto max-w-3xl pt-3 md:pt-4">
    <Link href="/clips/category/mp4-clips" className="text-sm font-bold hover:text-[var(--gold)]">← Mp4 Clips</Link>
    <h1 className="mt-3 text-2xl font-extrabold md:text-3xl">{item.title}</h1>
    <video controls playsInline preload="metadata" poster={item.image} className="mt-5 aspect-video w-full rounded-[1.5rem] bg-black shadow-xl">
      <source src={item.file} type="video/mp4"/></video>
    <div className="mt-4 flex flex-wrap items-center gap-3 text-sm" style={{color:"var(--muted)"}}>
      {item.size&&<span className="inline-flex items-center gap-1"><HardDrive size={15}/>{item.size}</span>}
      {item.views&&<span className="inline-flex items-center gap-1"><Eye size={15}/>{item.views} views</span>}
      <span className="ml-auto flex gap-2">
        <ShareButton title={item.title} path={`/clip/${id}`}/>
        <a href={item.file} download className="btn btn-gold !py-2"><Download size={15}/> Download MP4</a>
      </span>
    </div>
    {item.details&&<div className="card mt-5 p-6"><p className="bn whitespace-pre-line leading-relaxed" dir="auto">{item.details}</p></div>}
  </div>;
}
