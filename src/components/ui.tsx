"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { BookOpen, CalendarDays, ChevronLeft, ChevronRight, Download, Eye, FileText, HardDrive, Pause, Play, Share2, X } from "lucide-react";
import type { Item } from "@/lib/api";
import { usePlayer } from "./chrome";
import { SITE } from "@/lib/site";

export function ShareButton({title,path}:{title:string;path:string}){
  const [done,setDone]=useState(false);
  return <button className="icon-btn" aria-label={`Share ${title}`} onClick={async()=>{
    const url=`${location.origin}${path}`;
    try{if(navigator.share)await navigator.share({title,url});else{await navigator.clipboard.writeText(url);setDone(true);setTimeout(()=>setDone(false),1600);}}catch{}}}>
    {done?<span className="text-[10px] font-bold">OK</span>:<Share2 size={16}/>}</button>;
}
export function PlayButton({item,queue,size=44}:{item:Item;queue?:Item[];size?:number}){
  const {play,current,playing}=usePlayer();
  const active=current?.id===item.id&&current?.file===item.file;
  return <button aria-label={`${active&&playing?"Pause":"Play"} ${item.title}`} disabled={!item.file}
    onClick={()=>play(item,queue)} style={{width:size,height:size}}
    className="flex flex-none items-center justify-center rounded-full text-white shadow-md transition hover:scale-105 disabled:opacity-40"
    ><span className="flex h-full w-full items-center justify-center rounded-full" style={{background:"#132232",border:"1.5px solid #c39a3f"}}>
    {active&&playing?<Pause size={size*0.42}/>:<Play size={size*0.42} className="ml-0.5"/>}</span></button>;
}
const meta=(i:Item)=>[i.date&&{icon:CalendarDays,v:String(i.date).slice(0,10)},i.size&&{icon:HardDrive,v:i.size},
  i.views&&{icon:Eye,v:i.views},i.duration&&{icon:Play,v:i.duration}].filter(Boolean) as {icon:typeof Eye;v:string}[];

export function AudioList({items,detailBase="/bayan"}:{items:Item[];detailBase?:string}){
  if(!items.length)return null;
  return <div className="card overflow-hidden">
    <div className="hidden grid-cols-[3.5rem_1fr_7rem_6rem_8rem] gap-3 border-b px-5 py-3 text-[11px] font-extrabold uppercase tracking-widest md:grid"
      style={{borderColor:"var(--border)",color:"var(--muted)",background:"var(--surface2)"}}>
      <span>No.</span><span>Title</span><span>Date</span><span>Size</span><span className="text-right">Listen</span></div>
    <ul>{items.map((i,n)=><li key={i.id+n} className="flex items-center gap-2.5 border-b px-3 py-3 sm:gap-3 sm:px-4 last:border-0 hover:bg-[var(--surface2)]/60 md:grid md:grid-cols-[3.5rem_1fr_7rem_6rem_8rem] md:px-5"
      style={{borderColor:"var(--border)"}}>
      <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full text-[11px] font-extrabold" style={{background:"var(--surface2)",color:"var(--gold-dark)",border:"1px solid var(--border)"}}>{String(n+1).padStart(2,"0")}</span>
      <div className="min-w-0 flex-1">
        <Link href={`${detailBase}/${i.id}`} className="line-clamp-2 min-h-[2.7em] font-semibold leading-snug hover:text-[var(--teal)] md:min-h-0 md:truncate" title={i.title}>{i.title}
          {i.isNew&&<span className="ml-2 rounded-full px-2 py-0.5 align-middle text-[10px] font-extrabold uppercase tracking-widest text-white" style={{background:"#b91c1c"}}>New</span>}</Link>
        <p className="mt-0.5 flex h-4 flex-nowrap gap-x-3 overflow-hidden whitespace-nowrap text-xs" style={{color:"var(--muted)"}}>
          {i.voice&&<span>{i.voice}</span>}{i.poet&&<span>Poet: {i.poet}</span>}{meta(i).map((m,k)=>{const I=m.icon;return <span key={k} className="inline-flex items-center gap-1"><I size={12}/>{m.v}</span>})}
        </p></div>
      <span className="hidden text-sm md:block" style={{color:"var(--muted)"}}>{i.date?String(i.date).slice(0,10):"—"}</span>
      <span className="hidden text-sm md:block" style={{color:"var(--muted)"}}>{i.size||"—"}</span>
      <span className="flex items-center justify-end gap-2">
        <PlayButton item={i} queue={items}/>
        {i.file&&<a className="icon-btn" href={i.file} download aria-label={`Download ${i.title}`}><Download size={16}/></a>}
        <span className="hidden sm:block"><ShareButton title={i.title} path={`${detailBase}/${i.id}`}/></span>
      </span></li>)}</ul></div>;
}
export function EmptyState({title="Nothing here yet",bn,originalPath}:{title?:string;bn?:string;originalPath?:string}){
  return <div className="card pattern px-5 py-10 text-center md:px-6 md:py-12">
    <div className="arch mx-auto mb-4 flex h-16 w-14 items-end justify-center pb-2" style={{background:"var(--surface2)",border:"1.5px solid var(--gold)"}}>
      <BookOpen size={22} style={{color:"var(--gold)"}}/></div>
    <h3 className="text-lg font-bold">{title}</h3>
    {bn&&<p className="bn mt-1" style={{color:"var(--muted)"}}>{bn}</p>}
    <p className="mx-auto mt-2 max-w-md text-sm" style={{color:"var(--muted)"}}>
      Live data could not be loaded right now. Please try again shortly{originalPath?" — or open this section on the original site":""}.</p>
    {originalPath&&<a className="btn btn-teal mt-5" href={`${SITE.original}${originalPath}`} target="_blank" rel="noreferrer">Open original section</a>}
  </div>;
}
export function Pagination({page,lastPage,base,query="",alwaysPage=false,queryPage=false}:{page:number;lastPage?:number;base:string;query?:string;alwaysPage?:boolean;queryPage?:boolean}){
  const last=lastPage&&lastPage>1?lastPage:(page>=1?page+1:1);
  const href=(p:number)=>queryPage?`${base}${query?`${query}&page=${p}`:`?page=${p}`}`:`${base}${p>1||alwaysPage?`/${p}`:""}${query}`;
  const nums=[...new Set([1,page-1,page,page+1,last].filter(p=>p>=1&&p<=last))].sort((a,b)=>a-b);
  if(last<=1&&page<=1)return null;
  return <nav className="mt-8 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination">
    {page>1&&<Link className="icon-btn" href={href(page-1)} aria-label="Previous page"><ChevronLeft size={17}/></Link>}
    {nums.map(p=><Link key={p} href={href(p)} aria-current={p===page?"page":undefined}
      className="flex h-10 min-w-10 items-center justify-center rounded-full border px-3 text-sm font-bold"
      style={p===page?{background:"var(--teal)",color:"#fff",borderColor:"var(--teal)"}:{borderColor:"var(--border)",background:"var(--surface)"}}>{p}</Link>)}
    {(!lastPage||page<last)&&<Link className="icon-btn" href={href(page+1)} aria-label="Next page"><ChevronRight size={17}/></Link>}
  </nav>;
}
export function SectionHead({title,bn,desc,href}:{title:string;bn?:string;desc?:string;href?:string}){
  return <div className="mb-5 flex items-stretch justify-between gap-3 md:mb-7">
    <div className="flex gap-3 md:gap-4">
      <span className="w-[3px] flex-none rounded-full" style={{background:"linear-gradient(180deg,#c39a3f,#e6c67c)"}} aria-hidden/>
      <div>{bn&&<p className="bn eyebrow !tracking-[.22em]">{bn}</p>}
      <h2 className="mt-1 text-[22px] font-extrabold leading-tight tracking-tight md:text-[32px]">{title}</h2>
      {desc&&<p className="mt-1 text-sm" style={{color:"var(--muted)"}}>{desc}</p>}</div>
    </div>
    {href&&<Link href={href} className="flex flex-none items-center gap-1 self-start pt-1 text-xs font-extrabold uppercase tracking-widest hover:text-[var(--gold-dark)]" style={{color:"var(--gold-dark)"}}>View all <ChevronRight size={14}/></Link>}
  </div>;
}
export function PageHead({title,bn,desc}:{title:string;bn?:string;desc?:string}){
  return <div className="pattern mb-6 overflow-hidden rounded-3xl px-5 py-8 text-center text-white md:mb-8 md:rounded-[2rem] md:px-6 md:py-11"
    style={{background:"linear-gradient(140deg,#132232,#26415a)"}}>
    <p className="ar text-xl" style={{color:"#e6c67c"}}>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
    <p className="eyebrow mt-2 !text-[#e6c67c]">KhanqahBD</p>
    <h1 className="mt-2 text-[28px] font-extrabold leading-tight tracking-tight md:text-[44px]">{title}</h1>
    {bn&&<p className="bn mt-2 text-lg" style={{color:"#e6c67c"}}>{bn}</p>}
    {desc&&<p className="mx-auto mt-2 max-w-xl text-sm text-white/80">{desc}</p>}
  </div>;
}
export function ClipGrid({items}:{items:Item[]}){
  return <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
    {items.map(i=><Link key={i.id} href={`/clip/${i.id}`} className="card group flex h-full flex-col overflow-hidden transition hover:-translate-y-1">
      <div className="relative aspect-[4/5] flex-none" style={{background:"linear-gradient(160deg,#1d344c,#132232)"}}>
        {i.image&&<Image src={i.image} alt={i.title} fill sizes="(max-width:640px)50vw,240px" className="object-cover"/>}
        {i.duration&&<span className="absolute bottom-2 right-2 rounded-full bg-black/70 px-2 py-0.5 text-[11px] font-bold text-white">{i.duration}</span>}
        <span className="absolute inset-0 flex items-center justify-center"><span className="flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg transition group-hover:scale-110"
          style={{background:"rgba(6,63,58,.75)",border:"1.5px solid #e6c67c"}}><Play size={24} className="ml-1"/></span></span>
      </div>
      <div className="flex flex-1 flex-col p-3"><p className="line-clamp-2 min-h-10 text-sm font-semibold leading-snug">{i.title}</p>
        <p className="mt-auto min-h-4 pt-1 text-xs" style={{color:"var(--muted)"}}>{[i.date?.slice(0,10),i.size,i.views&&`${i.views} views`].filter(Boolean).join(" · ")||"\u00a0"}</p></div>
    </Link>)}</div>;
}
export function PosterGrid({items}:{items:Item[]}){
  const [sel,setSel]=useState<Item|null>(null);
  const isPdf=(i:Item)=>/\.pdf(\?|$)/i.test(i.file??"");
  const posters=items.filter(i=>!isPdf(i));
  const docs=items.filter(isPdf);
  return <>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
      {posters.map(i=><div key={i.id} className="card group flex h-full flex-col overflow-hidden">
        <button className="relative block aspect-[3/4] w-full flex-none" onClick={()=>setSel(i)} aria-label={`View poster ${i.title}`}
          style={{background:"linear-gradient(165deg,#1d344c,#132232)"}}>
          {i.image?<Image src={i.image} alt={i.title} fill sizes="(max-width:640px)50vw,300px" className="bg-white object-contain"/>
          :<span className="pattern flex h-full flex-col items-center justify-center gap-2 p-4 text-center text-white">
            <span className="ar text-2xl" style={{color:"#e6c67c"}}>ملفوظات</span><span className="font-bold">{i.title}</span></span>}
        </button>
        <div className="mt-auto flex items-center justify-between gap-2 p-3">
          <p className="line-clamp-2 min-h-10 text-sm font-semibold leading-snug">{i.title}</p>
          {(i.file||i.image)&&<a className="icon-btn !h-9 !w-9" href={i.file||i.image} download aria-label={`Download ${i.title}`}><Download size={15}/></a>}
        </div></div>)}
    </div>
    {docs.length>0&&<div className="mt-10"><SectionHead title="PDF Documents" bn="পিডিএফ ডকুমেন্ট"/>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{docs.map(i=>
        <div key={i.id} className="card flex h-full items-center gap-3 p-4">
          <FileText style={{color:"var(--gold)"}}/>
          <span className="min-w-0 flex-1"><span className="line-clamp-2 font-semibold leading-snug">{i.title}</span>
            {i.size&&<span className="text-xs" style={{color:"var(--muted)"}}>{i.size}</span>}</span>
          <a href={`https://docs.google.com/viewer?url=${encodeURIComponent(i.file??"")}`} target="_blank" rel="noreferrer"
            className="btn btn-teal !px-3 !py-2 !text-xs">Read</a>
          <a href={i.file} download className="icon-btn !h-9 !w-9" aria-label={`Download ${i.title}`}><Download size={15}/></a>
        </div>)}
      </div></div>}
    {sel&&<div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4" role="dialog" aria-modal="true" aria-label={sel.title} onClick={()=>setSel(null)}>
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-4" style={{background:"var(--surface)"}} onClick={e=>e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between gap-3"><h3 className="font-bold">{sel.title}</h3>
          <button className="icon-btn" onClick={()=>setSel(null)} aria-label="Close"><X size={17}/></button></div>
        {sel.image?<div className="relative aspect-[3/4] w-full"><Image src={sel.image} alt={sel.title} fill sizes="640px" className="rounded-2xl object-contain"/></div>
        :<div className="pattern flex aspect-[3/4] flex-col items-center justify-center rounded-2xl text-white" style={{background:"linear-gradient(165deg,#1d344c,#132232)"}}>
          <span className="ar text-4xl" style={{color:"#e6c67c"}}>ملفوظات</span><span className="mt-2 text-xl font-bold">{sel.title}</span></div>}
        {(sel.file||sel.image)&&<a className="btn btn-gold mt-4 w-full justify-center" href={sel.file||sel.image} download><Download size={16}/> Download Poster</a>}
      </div></div>}
  </>;
}
export function BookGrid({items}:{items:Item[]}){
  return <div className="grid grid-cols-2 gap-3 min-[420px]:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6">
    {items.map(b=><article key={b.id} className="card group flex h-full flex-col overflow-hidden transition hover:-translate-y-1">
      <a href={b.file?`https://docs.google.com/viewer?url=${encodeURIComponent(b.file)}`:undefined} target="_blank" rel="noreferrer" className="relative block aspect-[3/4] flex-none" aria-label={`Read ${b.title}`}
        style={{background:"linear-gradient(165deg,#1d344c,#132232)"}}>
        {b.image?<Image src={b.image} alt={`Cover of ${b.title}`} fill sizes="(max-width:640px)50vw,200px" className="object-cover"/>
        :<span className="pattern flex h-full items-center justify-center p-4 text-center font-bold text-white">{b.title}</span>}
      </a>
      <div className="flex flex-1 flex-col p-3">
        <h3 className="line-clamp-2 min-h-10 text-sm font-bold leading-snug" title={b.title}>{b.title}</h3>
        <p className="line-clamp-1 min-h-4 text-xs" style={{color:"var(--muted)"}}>{b.author||"\u00a0"}</p>
        <p className="mt-0.5 min-h-4 text-[11px]" style={{color:"var(--muted)"}}>{[b.size,b.views&&`${b.views} views`].filter(Boolean).join(" · ")||"\u00a0"}</p>
        <div className="mt-auto flex gap-2 pt-2.5">
          <a href={b.file?`https://docs.google.com/viewer?url=${encodeURIComponent(b.file)}`:undefined} target="_blank" rel="noreferrer" className="btn btn-teal flex-1 justify-center !px-2 !py-2 !text-xs"><BookOpen size={13}/> Read</a>
          <a href={b.file} download className="icon-btn !h-9 !w-9" aria-label={`Download ${b.title}`}><Download size={15}/></a>
        </div></div></article>)}
  </div>;
}

export function NumberedCard({title,bn,desc,href,items,detailBase="/bayan"}:
  {title:string;bn?:string;desc?:string;href:string;items:Item[];detailBase?:string}){
  return <div className="card flex h-full flex-col p-5 md:p-6">
    <div className="flex items-center gap-3">
      <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full" style={{background:"var(--brand-soft)",color:"var(--teal)"}}><BookOpen size={19}/></span>
      <div className="min-w-0">
        <h3 className="truncate text-[17px] font-extrabold tracking-tight">{title}</h3>
        {bn&&<p className="bn truncate text-[13px]" style={{color:"var(--muted)"}}>{bn}{desc?` · ${desc}`:""}</p>}
      </div>
    </div>
    <ul className="mt-4 flex-1">
      {items.slice(0,5).map((i,n)=><li key={i.id+n} className="flex items-center gap-3 border-b py-3 last:border-0" style={{borderColor:"var(--border)"}}>
        <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full text-[11px] font-extrabold" style={{background:"var(--surface2)",color:"var(--gold-dark)"}}>{String(n+1).padStart(2,"0")}</span>
        <div className="min-w-0 flex-1">
          <Link href={`${detailBase}/${i.id}`} className="line-clamp-2 min-h-[2.5em] text-sm font-semibold leading-snug hover:text-[var(--teal)]" title={i.title}>{i.title}</Link>
          {i.date&&<p className="mt-0.5 whitespace-nowrap text-[11px] font-bold uppercase tracking-wider" style={{color:"var(--gold-dark)"}}>{String(i.date).slice(0,12)}</p>}
        </div>
        <PlayButton item={i} queue={items} size={40}/>
      </li>)}
      {!items.length&&<li className="py-6 text-center text-sm" style={{color:"var(--muted)"}}>Latest {title.toLowerCase()} will appear here soon.</li>}
    </ul>
    <Link href={href} className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-widest" style={{color:"var(--gold-dark)"}}>
      View More <ChevronRight size={14}/></Link>
  </div>;
}
