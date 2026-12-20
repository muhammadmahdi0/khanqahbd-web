"use client";
import Link from "next/link";
import { useState } from "react";
import { CalendarDays, Check, Download, Eye, HardDrive, Link2, MessageCircle, Send, Share2, Tag, User } from "lucide-react";
import type { Item } from "@/lib/api";
import { PlayButton } from "./ui";
import { SITE } from "@/lib/site";

export function ShareRow({title,path}:{title:string;path:string}){
  const [copied,setCopied]=useState(false);
  const url=`${SITE.original}${path}`;
  const text=encodeURIComponent(`${title} — ${url}`);
  const links=[
    {label:"WhatsApp",icon:MessageCircle,href:`https://api.whatsapp.com/send?text=${text}`},
    {label:"Telegram",icon:Send,href:`https://telegram.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`},
    {label:"Facebook",icon:Share2,href:`https://facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`},
  ];
  return <div className="flex flex-wrap items-center justify-center gap-2" aria-label="Share">
    {links.map(l=>{const I=l.icon;return <a key={l.label} href={l.href} target="_blank" rel="noreferrer"
      className="btn border border-white/35 bg-white/10 !px-3.5 !py-2 !text-xs text-white backdrop-blur hover:border-[#e6c67c]">
      <I size={14}/> {l.label}</a>})}
    <button className="btn border border-white/35 bg-white/10 !px-3.5 !py-2 !text-xs text-white backdrop-blur hover:border-[#e6c67c]"
      onClick={async()=>{try{await navigator.clipboard.writeText(url);setCopied(true);setTimeout(()=>setCopied(false),1600);}catch{}}}>
      {copied?<Check size={14}/>:<Link2 size={14}/>} {copied?"Copied":"Copy Link"}</button>
  </div>;
}

export function AudioDetail({item,backHref,backLabel,sharePath}:{item:Item;backHref:string;backLabel:string;sharePath:string}){
  const rows=[[CalendarDays,"Date",item.date?.slice(0,10)],[Tag,"Category",item.category],
    [HardDrive,"Size",item.size],[Eye,"Views",item.views],[User,"Voice / Waiz",item.voice||SITE.hazrat],[User,"Poet",item.poet]]
    .filter(r=>r[2]) as [typeof Eye,string,string][];
  return <div className="mx-auto max-w-3xl pt-4">
    <Link href={backHref} className="text-sm font-bold hover:text-[var(--gold)]">← {backLabel}</Link>
    <div className="pattern mt-4 rounded-3xl p-5 text-white md:rounded-[2rem] md:p-10" style={{background:"linear-gradient(140deg,#26415a,#1d344c 55%,#040c16)"}}>
      <p className="ar text-center text-xl" style={{color:"#e6c67c"}}>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
      <h1 className="mt-3 text-center text-[21px] font-extrabold leading-snug md:text-3xl">{item.title}</h1>
      <p className="mt-2 text-center text-sm text-white/75">{SITE.hazrat}</p>
      <div className="mt-7 flex items-center justify-center gap-4">
        <PlayButton item={item} size={72}/>
      </div>
      <p className="mt-3 text-center text-xs text-white/70">Play · seek · speed · volume — in the player bar below</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {item.file&&<a href={item.file} download className="btn btn-gold"><Download size={16}/> Download MP3</a>}
      </div>
      <div className="mt-4"><ShareRow title={item.title} path={sharePath}/></div>
    </div>
    <div className="card mt-5 divide-y" style={{borderColor:"var(--border)"}}>
      {rows.map(([Icon,k,v])=><div key={k} className="flex items-center justify-between gap-4 px-5 py-3.5" style={{borderColor:"var(--border)"}}>
        <span className="flex items-center gap-2 text-sm font-semibold" style={{color:"var(--muted)"}}><Icon size={16}/>{k}</span>
        <span className="text-right text-sm font-bold">{v}</span></div>)}
    </div>
    {item.details&&<div className="card mt-5 p-5 md:p-6">
      <h2 className="mb-2 font-extrabold">Details <span className="bn" style={{color:"var(--gold)"}}>বিস্তারিত</span></h2>
      <p className="bn whitespace-pre-line leading-relaxed" dir="auto">{item.details}</p></div>}
  </div>;
}
