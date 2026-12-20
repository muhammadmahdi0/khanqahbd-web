"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { BookOpen, CalendarDays, Download, Headphones, Mail, MapPin, MessageCircle, Play, Radio, Search, Send, Smartphone, X } from "lucide-react";
import { SAFAR, SCHEDULE, SITE } from "@/lib/site";
import type { Banner, Item, NextMajlis, SafarItem } from "@/lib/api";
import { usePlayer } from "./chrome";

const SLIDES=[
  {k:"green",tag:"Khanqah Imdadia Ashrafia Akhtaria"},
  {k:"brown",tag:"Tazkia-e-Nafs · تزکیۂ نفس"},
  {k:"blue",tag:"Bayan · Kobita · Books · Live Majlis"},
];
export function Hero({banners=[{image:SITE.banner2}]}:{banners?:Banner[]}){
  const slides = banners.length>=3
    ? banners.slice(0,6).map((b,n)=>({src:b.image,link:b.link,...SLIDES[n%3]}))
    : SLIDES.map(s=>({src:banners[0]?.image||SITE.banner2,link:banners[0]?.link,...s}));
  const [i,setI]=useState(0);
  useEffect(()=>{const t=setInterval(()=>setI(v=>(v+1)%slides.length),6000);return()=>clearInterval(t);},[slides.length]);
  const s=slides[i%slides.length];
  return <section className="mt-3 md:mt-4">
    {/* banner shown clean and whole — no text, gradient or buttons over it */}
    <div className="relative -mx-4 aspect-[2000/594] overflow-hidden bg-white sm:-mx-6 lg:mx-0 lg:mt-5 lg:rounded-[36px]" style={{border:"1px solid var(--border)"}}>
      {slides.map((sl,n)=>{const img=<Image key={sl.src+n} src={sl.src} alt="Khanqah Imdadia Ashrafia Akhtaria banner" fill priority={n===0} sizes="1280px"
        className="object-cover transition-opacity duration-700" style={{opacity:n===i%slides.length?1:0}}/>;
        return sl.link&&n===i%slides.length
          ? <a key={sl.src+n} href={sl.link} target="_blank" rel="noreferrer" aria-label="Open banner link" className="absolute inset-0">{img}</a>
          : img;})}
    </div>
    <div className="mt-3 flex justify-center gap-2" role="tablist" aria-label="Hero slides">
      {slides.map((x,n)=><button key={x.src+n} role="tab" aria-selected={n===i} aria-label={`Banner ${n+1}`} onClick={()=>setI(n)}
        className="h-2 rounded-full transition-all" style={{width:n===i?32:10,background:n===i?"var(--gold)":"var(--border)"}}/>)}
    </div>
    <div className="relative mt-2 overflow-hidden px-2 py-6 text-center md:mt-4 md:px-10 md:py-8">
      <div className="mb-4 flex items-center justify-center gap-4 md:gap-8">
        <Image src={SITE.logo} alt="Khanqah Imdadia Ashrafia Akhtaria logo" width={100} height={99} className="hidden h-14 w-14 flex-none object-contain sm:block"/>
        <Image src={SITE.shaikhName} alt="Hazrat Maulana Shah Abdul Mateen Bin Hussain Saheb" width={640} height={110} className="h-auto max-h-14 w-auto max-w-[86%] object-contain md:max-h-20 md:max-w-[40%]"/>
        <Image src={SITE.walaName} alt="Hazrat Maulana Shah Hakeem Muhammad Akhtar Saheb" width={640} height={110} className="hidden h-auto max-h-20 w-auto max-w-[40%] object-contain md:block"/>
      </div>
      <p className="ar text-xl md:text-2xl" style={{color:"var(--gold-dark)"}}>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
      <p className="mt-3 flex items-center justify-center gap-3 text-[13px] font-medium sm:text-[15px]" style={{color:"var(--muted)"}}><span className="hidden h-px w-16 sm:block" style={{background:"var(--gold)"}}/>{s.tag}<span className="hidden h-px w-16 sm:block" style={{background:"var(--gold)"}}/></p>
      <h1 className="mx-auto mt-2 max-w-3xl text-[25px] font-extrabold leading-[1.15] tracking-tight md:text-[42px]">
        Hazrat Maulana Shah <span className="gold-grad">Abdul Matin</span> Bin Hussain Sahib <span className="text-xl align-middle md:text-2xl">(db)</span></h1>
      <p className="mt-3 flex flex-wrap justify-center gap-2">{SITE.titles.map(t=>
        <span key={t} className="rounded-full border px-3 py-1 text-xs font-semibold" style={{borderColor:"var(--border)",color:"var(--muted)"}}>{t}</span>)}</p>
      <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed" style={{color:"var(--muted)"}}>{SITE.lineage}</p>
      <div className="mt-5 grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-3 md:mt-6 md:flex md:flex-wrap md:justify-center md:gap-3">
        <Link href="#live" className="btn btn-gold justify-center"><Radio size={17}/> Live Broadcasting</Link>
        <Link href="/bayanaat/waiz/maulana-shah-abdul-mateen-sahib" className="btn btn-teal justify-center"><Headphones size={17}/> Listen Bayan</Link>
        <Link href="/books/category/bangla-books" className="btn btn-ghost justify-center"><BookOpen size={17}/> Books</Link>
      </div>
    </div>
  </section>;
}

/* correct next-majlis in Asia/Dhaka (UTC+6, no DST) */
function nextMajlis(now=new Date()){
  const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Dhaka",year:"numeric",month:"2-digit",day:"2-digit"}).format(now);
  const [y,m,d]=parts.split("-").map(Number);
  const cands:{at:Date;label:string;when:string}[]=[];
  for(let add=0;add<45;add++){
    const base=new Date(Date.UTC(y,m-1,d+add));
    const wd=base.getUTCDay(), day=base.getUTCDate();
    const at=(h:number,min:number)=>new Date(Date.UTC(base.getUTCFullYear(),base.getUTCMonth(),day,h-6,min));
    if(wd===5)cands.push({at:at(13,0),label:"Friday Bayan",when:"Friday · Before Juma Bayan 1:00 PM (BST)"});
    if(wd===2)cands.push({at:at(16,30),label:"Tuesday Majlis",when:"Tuesday · After Asar Namaz"});
    if(wd===4&&day>=8&&day<=14)cands.push({at:at(16,30),label:"Monthly Ijtima",when:"Second Thursday · After Asar"});
  }
  return cands.filter(c=>c.at>now).sort((a,b)=>+a.at-+b.at)[0];
}
const DAY_IDX:Record<string,number>={sunday:0,monday:1,tuesday:2,wednesday:3,thursday:4,friday:5,saturday:6};
function apiNext(api:NextMajlis|null|undefined,now:Date){
  if(!api?.day||!api?.time)return null;
  const wd=DAY_IDX[api.day.toLowerCase()]; const m=/^(\d{1,2}):(\d{2})/.exec(api.time);
  if(wd===undefined||!m)return null;
  const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Dhaka",year:"numeric",month:"2-digit",day:"2-digit"}).format(now);
  const [y,mo,d]=parts.split("-").map(Number);
  for(let add=0;add<8;add++){
    const base=new Date(Date.UTC(y,mo-1,d+add));
    if(base.getUTCDay()!==wd)continue;
    const at=new Date(Date.UTC(base.getUTCFullYear(),base.getUTCMonth(),base.getUTCDate(),Number(m[1])-6,Number(m[2])));
    if(at>now)return {at,label:api.title||"Next Majlis",
      when:`${api.day[0].toUpperCase()+api.day.slice(1)} · ${api.time} (BST)${api.location?` · At ${api.location}`:""}`};
  }
  return null;
}
export function LiveAndCountdown({live:initialLive,url,nextMajlis:apiNextMajlis}:
  {live:boolean;url?:string;nextMajlis?:NextMajlis|null}){
  const {play,current,playing,toggle}=usePlayer();
  const [live,setLive]=useState(initialLive);
  const [streamUrl,setStreamUrl]=useState(url);
  const liveRef=useRef(initialLive);
  const [now,setNow]=useState(()=>new Date()); const [modal,setModal]=useState(false);
  useEffect(()=>{const t=setInterval(()=>setNow(new Date()),1000);return()=>clearInterval(t);},[]);
  useEffect(()=>{
    let stop=false;
    const poll=async()=>{
      try{
        const r=await fetch("/api/on-air",{cache:"no-store"});
        if(!r.ok||stop)return;
        const j=await r.json();
        const on=j?.live===true;
        if(on&&!liveRef.current&&j?.url)setStreamUrl(`${j.url}?r=${Math.random().toString(36).slice(2)}`);
        else if(j?.url&&!liveRef.current)setStreamUrl(j.url);
        liveRef.current=on; setLive(on);
      }catch{/* keep last known state */}
    };
    poll();
    const t=setInterval(poll,60000);
    return()=>{stop=true;clearInterval(t);};
  },[]);
  const next=useMemo(()=>apiNext(apiNextMajlis,now)??nextMajlis(now),[apiNextMajlis,now]);
  const diff=Math.max(0,+next.at-+now);
  const dd=Math.floor(diff/864e5),hh=Math.floor(diff/36e5)%24,mm=Math.floor(diff/6e4)%60,ss=Math.floor(diff/1e3)%60;
  const isCurrent=current?.category==="live";
  return <section id="live" className="mt-5 grid gap-3 scroll-mt-24 md:mt-6 md:gap-4 lg:grid-cols-5">
    <div className="pattern flex min-h-[13.5rem] flex-col rounded-3xl p-5 text-white md:min-h-0 md:rounded-[2rem] md:p-6 lg:col-span-3" style={{background:"linear-gradient(140deg,#26415a,#1d344c 55%,#040c16)"}}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-xl font-extrabold"><Radio style={{color:"#e6c67c"}}/> Live Broadcasting</h2>
        <span className="flex items-center gap-2 rounded-full px-3 py-1 text-xs font-extrabold tracking-widest"
          style={{background:live?"rgba(229,72,77,.2)":"rgba(255,255,255,.14)",color:"#fff",border:"1px solid rgba(255,255,255,.25)"}}>
          <span className={`h-2 w-2 rounded-full bg-white ${live?"live-dot":"opacity-50"}`}/>{live?"ON AIR":"OFFAIR"}</span>
      </div>
      <p className="bn mb-5 mt-2 text-white/80">{live?"সরাসরি মজলিস চলছে — এখনই শুনুন।":"এই মুহূর্তে সরাসরি সম্প্রচার বন্ধ আছে। পরবর্তী মজলিসে আবার শুনতে পারবেন, ইনশাআল্লাহ।"}</p>
      <button disabled={!live||!streamUrl} onClick={()=>isCurrent?toggle():streamUrl&&play({id:"live",title:"Live Broadcasting — KhanqahBD",file:streamUrl,category:"live"})}
        className="btn btn-gold mt-auto self-start disabled:cursor-not-allowed disabled:opacity-45" style={{marginTop:"auto"}}>
        <Play size={17}/> {live?(isCurrent&&playing?"Pause Live":"Play Live"):"Live is Offair"}</button>
    </div>
    <div className="card flex min-h-[13.5rem] flex-col p-5 md:min-h-0 md:p-6 lg:col-span-2">
      <h2 className="flex items-center gap-2 text-lg font-extrabold"><CalendarDays style={{color:"var(--gold)"}}/> Next Majlis</h2>
      <p className="mt-1 font-bold" style={{color:"var(--teal)"}}>{next.label}</p>
      <p className="text-sm" style={{color:"var(--muted)"}}>{next.when}</p>
      <div className="mb-4 mt-4 grid grid-cols-4 gap-2 text-center">
        {[[dd,"Days"],[hh,"Hours"],[mm,"Mins"],[ss,"Secs"]].map(([v,l])=>
          <div key={l} className="rounded-2xl py-3" style={{background:"var(--surface2)"}}>
            <p className="text-2xl font-extrabold tabular-nums">{String(v).padStart(2,"0")}</p>
            <p className="text-[10px] font-bold uppercase tracking-widest" style={{color:"var(--muted)"}}>{l}</p></div>)}
      </div>
      <button className="btn btn-teal mt-auto w-full justify-center" style={{marginTop:"auto"}} onClick={()=>setModal(true)}><MapPin size={16}/> Schedule &amp; Map</button>
    </div>
    {modal&&<div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4" role="dialog" aria-modal="true" aria-label="Schedule and map" onClick={()=>setModal(false)}>
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6" style={{background:"var(--surface)"}} onClick={e=>e.stopPropagation()}>
        <div className="flex items-center justify-between"><h3 className="text-xl font-extrabold">Majlis Schedule &amp; Map</h3>
          <button className="icon-btn" onClick={()=>setModal(false)} aria-label="Close"><X size={17}/></button></div>
        <div className="mt-4 space-y-3">{SCHEDULE.map(s=>
          <div key={s.day} className="rounded-2xl border p-4" style={{borderColor:"var(--border)",background:"var(--surface2)"}}>
            <p className="font-extrabold" style={{color:"var(--teal)"}}>{s.day}</p>
            <p className="text-sm" style={{color:"var(--muted)"}}>{s.place}</p>
            {s.items.map(i=><p key={i} className="mt-1 text-sm font-semibold">• {i}</p>)}
          </div>)}</div>
        <iframe title="Map — Baitul Haque Jame Masjid, Dhalka Nagar, Dhaka" src={SITE.mapEmbed}
          className="mt-4 h-72 w-full rounded-2xl border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>
        <p className="mt-2 text-xs" style={{color:"var(--muted)"}}>Baitul Haque Jame Masjid (Chapra Masjid), Dhalka Nagar Ln, Dhaka · {SITE.address}</p>
      </div></div>}
  </section>;
}
export function ContactAppSearch(){
  const [q,setQ]=useState(""); const router=useRouter();
  return <section className="mt-4 grid gap-3 md:mt-6 md:grid-cols-3 md:gap-4">
    <div className="card flex h-full min-h-[11.5rem] flex-col p-5 md:min-h-0 md:p-6">
      <h2 className="font-extrabold">Contact Us</h2>
      <div className="mt-3 space-y-2 text-sm">
        <a className="flex items-center gap-2 hover:text-[var(--teal)]" href={SITE.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={16} style={{color:"var(--gold)"}}/> WhatsApp {SITE.whatsappLabel}</a>
        <a className="flex items-center gap-2 hover:text-[var(--teal)]" href={SITE.telegram} target="_blank" rel="noreferrer"><Send size={16} style={{color:"var(--gold)"}}/> Telegram @KhanqahBD</a>
        <a className="flex items-center gap-2 hover:text-[var(--teal)]" href={`mailto:${SITE.email}`}><Mail size={16} style={{color:"var(--gold)"}}/> {SITE.email}</a>
      </div>
    </div>
    <div className="card flex h-full min-h-[11.5rem] flex-col p-5 md:min-h-0 md:p-6">
      <h2 className="font-extrabold">Get Mobile App</h2>
      <div className="mt-3 flex flex-col gap-2">
        <a href={SITE.play} target="_blank" rel="noreferrer" className="btn btn-teal justify-center"><Smartphone size={16}/> Google Play</a>
        <a href={SITE.appStore} target="_blank" rel="noreferrer" className="btn btn-ghost justify-center"><Smartphone size={16}/> App Store</a>
      </div>
    </div>
    <div className="card pattern flex h-full min-h-[11.5rem] flex-col p-5 md:min-h-0 md:p-6">
      <h2 className="font-extrabold">Search Bayan</h2>
      <form className="mt-3 flex gap-2" role="search" onSubmit={e=>{e.preventDefault();if(q.trim())router.push(`/search?q=${encodeURIComponent(q.trim())}`);}}>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search title…" aria-label="Search bayan"
          className="min-w-0 flex-1 rounded-full border px-4 py-2.5 text-sm outline-none" style={{borderColor:"var(--border)",background:"var(--surface)"}}/>
        <button className="btn btn-gold !px-4" aria-label="Search"><Search size={16}/></button>
      </form>
      <p className="bn mt-2 text-xs" style={{color:"var(--muted)"}}>বয়ান খুঁজুন — শিরোনাম লিখে সার্চ করুন</p>
    </div>
  </section>;
}
export function QuoteBanner({doc}:{doc?:Item|null}){
  const image=doc?.image||SITE.banner2;
  const target=doc?.file||image;
  return <section className="mt-5 overflow-hidden rounded-3xl md:mt-6 md:rounded-[2rem]" style={{border:"1px solid var(--gold)"}}>
    {/* banner shown clean and whole — nothing over it */}
    <a href={target} target="_blank" rel="noreferrer" aria-label={doc?.title||"Home banner"} className="block bg-white">
      <Image src={image} alt={doc?.title||"Home banner — KhanqahBD"} width={1600} height={900} sizes="1280px" className="h-auto w-full object-contain"/>
    </a>
    <div className="flex items-center justify-between gap-3 px-5 py-3" style={{background:"var(--surface)"}}>
      <p className="bn min-w-0 truncate font-bold">{doc?.title||"হোম ব্যানার"}</p>
      <a href={target} download className="btn btn-ghost flex-none !px-3.5 !py-2 text-sm"><Download size={15}/> Download</a>
    </div>
  </section>;
}
export function SafarList({items}:{items?:SafarItem[]}){
  const list: SafarItem[]=items?.length?items:SAFAR.map(t=>({title:t,slug:""}));
  return <ol className="grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2 md:gap-3 lg:grid-cols-4">
    {list.map((s,i)=><li key={s.slug+s.title}><Link href={s.slug?`/bayanaat/category/${s.slug}`:"/asfaar"}
      className="card flex h-full items-center gap-3 p-4 transition hover:-translate-y-0.5">
      <span className="arch flex h-11 w-10 flex-none items-center justify-center font-extrabold text-white"
        style={{background:"linear-gradient(160deg,#1d344c,#132232)",border:"1.5px solid #c39a3f"}}>{i+1}</span>
      <span className="min-w-0"><span className="line-clamp-2 min-h-[2.7em] font-bold leading-snug">{s.title}</span>
        {s.audiosCount!==undefined&&<span className="text-xs" style={{color:"var(--muted)"}}>{s.audiosCount} audios</span>}</span>
    </Link></li>)}
  </ol>;
}

export function BannerStrip({banners}:{banners:Banner[]}){
  const [sel,setSel]=useState<string|null>(null);
  if(banners.length<2)return null;
  return <section className="mt-12">
    <div className="no-scrollbar -mx-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-3 pb-2 sm:-mx-4 sm:gap-4 sm:px-4">
      {banners.map((b,n)=>{const src=b.image;return <figure key={src} className="card group flex w-[78vw] max-w-80 flex-none snap-center flex-col overflow-hidden sm:w-72 md:w-96 md:max-w-none">
        <button className="relative block aspect-[16/9] w-full" onClick={()=>setSel(src)} aria-label={`View banner ${n+1}`}>
          <Image src={src} alt={`KhanqahBD banner ${n+1}`} fill sizes="384px" className="object-cover transition group-hover:scale-105"/>
        </button>
        <figcaption className="mt-auto flex items-center justify-between p-3">
          <span className="text-xs font-bold uppercase tracking-widest" style={{color:"var(--muted)"}}>Banner {n+1}</span>
        </figcaption></figure>})}
    </div>
    {sel&&<div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4" role="dialog" aria-modal="true" aria-label="Banner" onClick={()=>setSel(null)}>
      <div className="w-full max-w-4xl rounded-3xl p-3" style={{background:"var(--surface)"}} onClick={e=>e.stopPropagation()}>
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl">
          <Image src={sel} alt="KhanqahBD banner" fill sizes="896px" className="object-contain"/></div>
        <div className="flex gap-2 pt-3">
          <button className="btn btn-ghost" onClick={()=>setSel(null)}><X size={16}/> Close</button>
        </div></div></div>}
  </section>;
}

export function QuickAccess(){
  const tiles=[["Live Majlis","/#live"],["Juma Bayan","/bayanaat/category/juma-bayan"],
    ["Kobita","/ashaars"],["Books","/books/category/bangla-books"],
    ["Posters","/documents/bangla"],["Ask Hazrat","/ask-hazrat"]];
  return <nav aria-label="Quick access" className="card mx-auto mt-6 grid max-w-[940px] grid-cols-3 gap-y-5 px-2 py-5 min-[520px]:grid-cols-6 lg:px-4">
    {tiles.map(([label,href],n)=><Link key={href} href={href}
      className="group flex flex-col items-center gap-2 px-2 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-extrabold transition group-hover:-translate-y-0.5" style={{background:"var(--icon-bg)",color:"var(--teal)"}}>{String(n+1).padStart(2,"0")}</span>
      <span className="text-[13px] leading-snug sm:text-sm">{label}</span></Link>)}
  </nav>;
}
