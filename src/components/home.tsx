"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { BookOpen, CalendarDays, Check, ChevronLeft, ChevronRight, Download, Headphones, Mail, MapPin, MessageCircle, Pause, Play, Radio, Search, Send, Smartphone, X } from "lucide-react";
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
    ? banners.slice(0,6).map(b=>({src:b.image,link:b.link}))
    : [{src:banners[0]?.image||SITE.banner2,link:banners[0]?.link}];
  const [i,setI]=useState(0);
  useEffect(()=>{const t=setInterval(()=>setI(v=>(v+1)%slides.length),6000);return()=>clearInterval(t);},[slides.length]);
  const cur=i%slides.length;
  return <section className="relative mt-3 md:mt-5">
    <h1 className="sr-only">Hazrat Maulana Shah Abdul Matin Bin Hussain Sahib (db) — Khanqah Imdadia Ashrafia Akhtaria</h1>
    {/* banner carousel clean and whole — no text/buttons over the artwork except carousel controls */}
    <div className="relative aspect-[2000/594] w-full overflow-hidden rounded-[20px] bg-white shadow-xl md:rounded-[28px]" style={{border:"1px solid var(--border)"}}>
      {slides.map((sl,n)=>{const img=<Image key={sl.src+n} src={sl.src} alt="Khanqah Imdadia Ashrafia Akhtaria banner" fill priority={n===0} sizes="1400px"
        className="object-cover transition-opacity duration-700" style={{opacity:n===cur?1:0}}/>;
        return sl.link&&n===cur
          ? <a key={sl.src+n} href={sl.link} target="_blank" rel="noreferrer" aria-label="Open banner link" className="absolute inset-0">{img}</a>
          : img;})}
      {slides.length>1&&<>
        <button aria-label="Previous banner" onClick={()=>setI((cur-1+slides.length)%slides.length)}
          className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur transition hover:bg-black/55"><ChevronLeft size={20}/></button>
        <button aria-label="Next banner" onClick={()=>setI((cur+1)%slides.length)}
          className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur transition hover:bg-black/55"><ChevronRight size={20}/></button>
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/35 px-2.5 py-1.5 backdrop-blur" role="tablist" aria-label="Hero slides">
          {slides.map((x,n)=><button key={x.src+n} role="tab" aria-selected={n===cur} aria-label={`Banner ${n+1}`} onClick={()=>setI(n)}
            className="h-2 rounded-full transition-all" style={{width:n===cur?22:8,background:n===cur?"#e6c67c":"rgba(255,255,255,.65)"}}/>)}
        </div></>}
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
  return <section id="live" className="pattern relative mt-5 scroll-mt-24 overflow-hidden rounded-[20px] p-5 text-white shadow-xl md:mt-7 md:p-7" style={{background:"linear-gradient(140deg,#132232,#26415a)"}}>
    <div className="grid items-center gap-5 md:grid-cols-[1fr_auto_1fr]">
      <div className="text-center md:text-left">
        <p className="eyebrow !text-[#e6c67c]">Next Majlis</p>
        <h2 className="mt-1.5 text-xl font-extrabold md:text-2xl">{next.label}</h2>
        <p className="mt-1 text-sm text-white/75">{next.when}</p>
        <p className="mt-2 text-sm font-bold tabular-nums" style={{color:"#e6c67c"}}>
          Starts in {dd>0?`${dd}d `:""}{String(hh).padStart(2,"0")}h {String(mm).padStart(2,"0")}m {String(ss).padStart(2,"0")}s</p>
      </div>
      <div className="flex flex-col items-center gap-2.5">
        <button disabled={!live||!streamUrl} aria-label={live?"Play live broadcast":"Live is offair"}
          onClick={()=>isCurrent?toggle():streamUrl&&play({id:"live",title:"Live Broadcasting — KhanqahBD",file:streamUrl,category:"live"})}
          className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full text-white transition disabled:cursor-not-allowed disabled:opacity-50"
          style={{background:"rgba(255,255,255,.08)",border:`2px solid ${live?"#22c55e":"rgba(255,255,255,.35)"}`,boxShadow:live?"0 0 0 8px rgba(34,197,94,.15)":"none"}}>
          {isCurrent&&playing?<Pause size={30}/>:<Play size={30} className="ml-1"/>}</button>
        <p className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[.22em]">
          <span className={`h-2 w-2 rounded-full ${live?"live-dot":"opacity-50"}`} style={{background:live?"#22c55e":"#fff"}}/>
          {live?"Broadcasting Now":"Live Offair"}</p>
        <p className="bn max-w-[16rem] text-center text-[13px] text-white/70">{live?"সরাসরি মজলিস চলছে — এখনই শুনুন।":"এই মুহূর্তে সরাসরি সম্প্রচার বন্ধ আছে।"}</p>
      </div>
      <div className="flex flex-col items-center gap-3 md:items-end">
        <button className="btn border border-white/35 bg-white/10 text-white" onClick={()=>setModal(true)}><MapPin size={16}/> Full Schedule</button>
        <Link href="/bayanaat/waiz/maulana-shah-abdul-mateen-sahib" className="btn btn-gold"><Headphones size={16}/> Listen Bayan</Link>
      </div>
    </div>
    {modal&&<div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4" role="dialog" aria-modal="true" aria-label="Schedule and map" onClick={()=>setModal(false)}>
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6" style={{background:"var(--surface)",color:"var(--text)"}} onClick={e=>e.stopPropagation()}>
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
  return <nav aria-label="Quick access" className="card mt-4 grid grid-cols-2 overflow-hidden min-[520px]:grid-cols-3 lg:grid-cols-6">
    {tiles.map(([label,href],n)=><Link key={href} href={href}
      className="flex min-h-[4.5rem] flex-col items-center justify-center gap-1 border-[var(--border)] px-3 py-3 text-center text-sm font-bold transition hover:bg-[var(--surface2)]"
      style={{borderRightWidth:n%6!==5?1:0,borderBottomWidth:1}}>
      <span className="text-[11px] font-extrabold" style={{color:"var(--gold-dark)"}}>{String(n+1).padStart(2,"0")}</span>{label}</Link>)}
  </nav>;
}

export function SearchBand(){
  const [q,setQ]=useState(""); const router=useRouter();
  return <section className="mt-5 rounded-[20px] px-4 py-6 md:mt-7 md:py-8" style={{background:"#132232"}}>
    <form role="search" className="mx-auto flex max-w-2xl items-center gap-2 rounded-full bg-white p-1.5 pl-5 shadow-lg"
      onSubmit={e=>{e.preventDefault();if(q.trim())router.push(`/search?q=${encodeURIComponent(q.trim())}`);}}>
      <Search size={19} className="flex-none" style={{color:"#5b6b7c"}}/>
      <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search bayan, kobita, books…" aria-label="Search"
        className="min-w-0 flex-1 bg-transparent text-[15px] text-[#11273e] outline-none placeholder:text-[#5b6b7c]"/>
      <button className="btn btn-gold flex-none !px-5">Search</button>
    </form>
  </section>;
}
export function ExploreStrip(){
  const links=[["Bayanaat & Majalis","#bayanaat"],["Latest Clips","#clips"],["Featured Books","#books"],
    ["Safar & Series","#safar"],["Posters","#posters"],["Take KhanqahBD With You","#app"]];
  return <nav aria-label="Explore this page" className="card no-scrollbar mt-4 flex gap-1 overflow-x-auto p-2">
    {links.map(([label,href])=><a key={href} href={href}
      className="flex-none rounded-full px-4 py-2.5 text-sm font-semibold transition hover:bg-[var(--surface2)]" style={{color:"var(--muted)"}}>{label}</a>)}
  </nav>;
}
export function AppPromo(){
  return <section id="app" className="card mt-9 scroll-mt-24 overflow-hidden md:mt-12">
    <div className="grid items-center gap-6 p-6 md:grid-cols-2 md:p-10">
      <div>
        <p className="eyebrow">Mobile App</p>
        <h2 className="mt-2 text-[24px] font-extrabold tracking-tight md:text-[32px]">Take KhanqahBD With You</h2>
        <ul className="mt-4 space-y-2.5 text-[15px]" style={{color:"var(--muted)"}}>
          {["Listen to bayan & live majlis anywhere","Bayan, kobita, books and posters in one app","Free on Android and iPhone"].map(t=>
            <li key={t} className="flex items-center gap-2.5"><span className="flex h-6 w-6 flex-none items-center justify-center rounded-full" style={{background:"var(--brand-soft)",color:"var(--teal)"}}><Check size={14}/></span>{t}</li>)}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={SITE.play} target="_blank" rel="noreferrer" className="btn btn-teal"><Smartphone size={16}/> Google Play</a>
          <a href={SITE.appStore} target="_blank" rel="noreferrer" className="btn btn-ghost"><Smartphone size={16}/> App Store</a>
        </div>
      </div>
      <div className="mx-auto w-52 overflow-hidden rounded-[2rem] border-4 shadow-2xl md:w-60" style={{borderColor:"#132232"}}>
        <Image src="/app-home.png" alt="KhanqahBD mobile app home screen" width={540} height={1200} className="aspect-[9/19] w-full object-cover object-top"/>
      </div>
    </div>
  </section>;
}
export function VisitPanel(){
  return <section className="pattern relative mt-9 overflow-hidden rounded-[20px] p-6 text-white md:mt-12 md:p-10" style={{background:"linear-gradient(140deg,#132232,#26415a)"}}>
    <p className="eyebrow !text-[#e6c67c]">Visit</p>
    <h2 className="mt-2 max-w-2xl text-[24px] font-extrabold leading-tight tracking-tight md:text-[32px]">{SITE.khanqah}</h2>
    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80">{SITE.hazrat} — {SITE.titles.join(" · ")}. {SITE.lineage}</p>
    <div className="mt-6 grid gap-3 sm:grid-cols-3">
      {SCHEDULE.map(s=><div key={s.day} className="rounded-2xl border border-white/15 bg-white/5 p-4">
        <p className="font-extrabold" style={{color:"#e6c67c"}}>{s.day}</p>
        <p className="mt-0.5 text-[13px] text-white/70">{s.place}</p>
        {s.items.map(i=><p key={i} className="mt-1 text-sm font-semibold">{i}</p>)}
      </div>)}
    </div>
    <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/85">
      <span className="flex items-center gap-2"><MapPin size={16} style={{color:"#e6c67c"}}/>{SITE.address}</span>
      <a className="flex items-center gap-2 hover:text-[#e6c67c]" href={SITE.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp {SITE.whatsappLabel}</a>
      <a className="flex items-center gap-2 hover:text-[#e6c67c]" href={`mailto:${SITE.email}`}><Mail size={16}/> {SITE.email}</a>
    </p>
  </section>;
}
