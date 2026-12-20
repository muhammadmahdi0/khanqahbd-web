"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { BookOpen, ChevronDown, Download, Headphones, Home, Menu, Moon, Pause, Play, Radio, Search, Share2, SkipBack, SkipForward, Sun, Volume2, VolumeX, X } from "lucide-react";
import { NAV, SITE } from "@/lib/site";
import type { Item } from "@/lib/api";

/* ---------------- global audio player ---------------- */
type PlayerCtx = { play:(item:Item,queue?:Item[])=>void; current:Item|null; playing:boolean; toggle:()=>void };
const Ctx = createContext<PlayerCtx>({play:()=>{},current:null,playing:false,toggle:()=>{}});
export const usePlayer = () => useContext(Ctx);
const fmt=(s:number)=>{if(!isFinite(s)||s<0)return"0:00";const m=Math.floor(s/60),x=Math.floor(s%60);return `${m}:${String(x).padStart(2,"0")}`};

export function PlayerProvider({children}:{children:React.ReactNode}){
  const audioRef=useRef<HTMLAudioElement|null>(null);
  const [current,setCurrent]=useState<Item|null>(null);
  const [queue,setQueue]=useState<Item[]>([]);
  const [playing,setPlaying]=useState(false);
  const [time,setTime]=useState(0); const [dur,setDur]=useState(0);
  const [speed,setSpeed]=useState(1); const [vol,setVol]=useState(.8); const [muted,setMuted]=useState(false);
  const play=useCallback((item:Item,q?:Item[])=>{
    if(!item.file)return;
    if(q?.length)setQueue(q.filter(i=>i.file));
    setCurrent(prev=>{
      if(prev?.id===item.id&&prev.file===item.file){const a=audioRef.current;if(a){a.paused?a.play().catch(()=>{}):a.pause();}return prev;}
      return item;
    });
  },[]);
  useEffect(()=>{const a=audioRef.current;if(!a||!current?.file)return;
    if(a.src!==current.file){a.src=current.file;a.playbackRate=speed;a.volume=vol;a.muted=muted;}
    a.play().catch(()=>{});
    if("mediaSession" in navigator){navigator.mediaSession.metadata=new MediaMetadata({title:current.title,artist:SITE.hazrat,album:SITE.khanqah});
      navigator.mediaSession.setActionHandler("play",()=>a.play().catch(()=>{}));
      navigator.mediaSession.setActionHandler("pause",()=>a.pause());}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[current]);
  const toggle=useCallback(()=>{const a=audioRef.current;if(!a)return;a.paused?a.play().catch(()=>{}):a.pause();},[]);
  const idx=queue.findIndex(i=>i.id===current?.id);
  const step=(d:number)=>{const n=queue[idx+d];if(n)setCurrent(n);};
  const share=async()=>{if(!current)return;const url=`${location.origin}/bayan/${current.id}`;
    try{if(navigator.share)await navigator.share({title:current.title,url});else await navigator.clipboard.writeText(url);}catch{}};
  return <Ctx.Provider value={{play,current,playing,toggle}}>
    {children}
    <audio ref={audioRef} preload="metadata"
      onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}
      onTimeUpdate={e=>setTime(e.currentTarget.currentTime)}
      onLoadedMetadata={e=>setDur(e.currentTarget.duration)}
      onEnded={()=>step(1)} />
    {current&&<div className="fixed inset-x-2 bottom-[calc(5.6rem+env(safe-area-inset-bottom))] md:bottom-4 z-50 mx-auto max-w-3xl rounded-3xl border p-2.5 shadow-2xl backdrop-blur sm:p-3"
      style={{background:"rgba(47,85,70,.97)",borderColor:"#e6c67c",color:"#f2f7f1"}} role="region" aria-label="Audio player">
      <div className="flex items-center gap-3">
        <button aria-label={playing?"Pause":"Play"} onClick={toggle} className="flex h-12 w-12 flex-none items-center justify-center rounded-full" style={{background:"linear-gradient(135deg,#c39a3f,#e6c67c)",color:"#132232"}}>
          {playing?<Pause size={22}/>:<Play size={22} className="ml-0.5"/>}</button>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{current.title}</p>
          <div className="flex items-center gap-2 text-[11px] opacity-80">
            <span>{fmt(time)}</span>
            <input aria-label="Seek" type="range" min={0} max={dur||0} step={1} value={Math.min(time,dur||0)}
              onChange={e=>{const a=audioRef.current;if(a){a.currentTime=Number(e.target.value);setTime(Number(e.target.value));}}} className="h-1 flex-1"/>
            <span>{current.category==="live"?"LIVE":fmt(dur)}</span>
          </div>
        </div>
        <div className="flex items-center gap-0.5 sm:gap-1">
          <button aria-label="Previous" disabled={idx<=0} onClick={()=>step(-1)} className="p-2 disabled:opacity-30"><SkipBack size={18}/></button>
          <button aria-label="Next" disabled={idx<0||idx>=queue.length-1} onClick={()=>step(1)} className="p-2 disabled:opacity-30"><SkipForward size={18}/></button>
          <button aria-label="Playback speed" className="w-11 text-xs font-bold" onClick={()=>{const s=speed>=2?0.75:+(speed+0.25).toFixed(2);setSpeed(s);if(audioRef.current)audioRef.current.playbackRate=s;}}>{speed}×</button>
          <button aria-label={muted?"Unmute":"Mute"} onClick={()=>{setMuted(!muted);if(audioRef.current)audioRef.current.muted=!muted;}} className="p-2">{muted||vol===0?<VolumeX size={18}/>:<Volume2 size={18}/>}</button>
          <input aria-label="Volume" type="range" min={0} max={1} step={0.05} value={muted?0:vol} className="hidden w-16 sm:block"
            onChange={e=>{const v=Number(e.target.value);setVol(v);setMuted(false);if(audioRef.current){audioRef.current.volume=v;audioRef.current.muted=false;}}}/>
          <button aria-label="Share" onClick={share} className="p-2"><Share2 size={18}/></button>
          {current.file&&<a aria-label="Download" href={current.file} download className="p-2"><Download size={18}/></a>}
        </div>
        <button aria-label="Close player" onClick={()=>{audioRef.current?.pause();setCurrent(null);}} className="p-2"><X size={18}/></button>
      </div>
    </div>}
  </Ctx.Provider>;
}

/* ---------------- header / drawer / bottom nav ---------------- */
function Logo(){return <Link href="/" className="flex flex-none shrink-0 items-center gap-2.5" aria-label="KhanqahBD home">
  <span className="flex h-10 w-10 flex-none shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white shadow-md ring-1 ring-black/5">
    <Image src={SITE.logo} alt="Khanqah Imdadia Ashrafia Akhtaria logo" width={100} height={99} priority className="h-9 w-9 flex-none object-contain"/></span>
  <span className="hidden whitespace-nowrap leading-tight min-[420px]:block"><span className="block text-xl font-bold tracking-tight">KHANQAH<span style={{color:"var(--gold)"}}>BD</span></span>
  <span className="bn block text-[11px]" style={{color:"var(--muted)"}}>খানকাহ ইমদাদিয়া আশরাফিয়া আখতারিয়া</span></span></Link>}

export function Header(){
  const [open,setOpen]=useState(false); const [q,setQ]=useState(""); const router=useRouter(); const path=usePathname();
  const [dark,setDark]=useState(false);
  const [prevPath,setPrevPath]=useState(path);
  if(prevPath!==path){setPrevPath(path);setOpen(false);}
  useEffect(()=>{const id=requestAnimationFrame(()=>
    setDark(document.documentElement.classList.contains("dark")));return()=>cancelAnimationFrame(id);},[]);
  const toggleTheme=()=>{const d=!dark;setDark(d);document.documentElement.classList.toggle("dark",d);try{localStorage.setItem("khanqah-theme",d?"dark":"light")}catch{}};
  const submit=(e:React.FormEvent)=>{e.preventDefault();if(q.trim())router.push(`/search?q=${encodeURIComponent(q.trim())}`);};
  return <>
  <header className="nav-blur sticky top-0 z-40 border-b" style={{borderColor:"var(--border)"}}>
    <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 sm:px-6 lg:px-8">
      <Logo/>
      <nav className="ml-2 hidden flex-1 items-center justify-center gap-0.5 xl:flex" aria-label="Main">
        {NAV.map(n=><div key={n.label} className="group relative">
          <Link href={n.href} className="flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium hover:bg-[var(--surface2)]" style={{color:"var(--muted)"}}>
            {n.label}{n.children&&<ChevronDown size={13}/>}</Link>
          {n.children&&<div className="invisible absolute left-0 top-full z-50 w-60 translate-y-1 rounded-2xl border p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
            style={{background:"var(--surface)",borderColor:"var(--border)"}}>
            {n.children.map(c=><Link key={c.href+c.label} href={c.href} className="block rounded-xl px-3 py-2 text-sm hover:bg-[var(--surface2)]">{c.label}</Link>)}
          </div>}
        </div>)}
      </nav>
      <form onSubmit={submit} className="ml-auto hidden items-center md:flex" role="search">
        <div className="flex items-center gap-2 rounded-full border px-3 py-2" style={{background:"var(--surface)",borderColor:"var(--border)"}}>
          <Search size={16} style={{color:"var(--muted)"}}/>
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search bayan…" aria-label="Search bayan" className="w-28 bg-transparent text-sm outline-none 2xl:w-40"/>
        </div>
      </form>
      <Link href="/#live" className="ml-auto hidden items-center gap-2 rounded-full px-3.5 py-2 text-xs font-bold min-[520px]:flex md:ml-0" style={{background:"var(--brand-soft)",color:"var(--teal)"}}><span className="live-dot h-2 w-2 rounded-full" style={{background:"#e5484d"}}/> Live</Link>
      <button className="icon-btn !rounded-lg !border-0 !bg-transparent" onClick={toggleTheme} aria-label={dark?"Light mode":"Dark mode"}>{dark?<Sun size={18}/>:<Moon size={18}/>}</button>
      <button className="icon-btn !rounded-lg !border-0 !bg-transparent xl:hidden" onClick={()=>setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open?<X size={19}/>:<Menu size={19}/>}</button>
    </div>
    {open&&<div className="max-h-[78vh] overflow-y-auto border-t px-4 py-3 xl:hidden" style={{borderColor:"var(--border)",background:"var(--surface)"}}>
      <form onSubmit={submit} className="mb-3 flex items-center gap-2 rounded-full border px-3 py-2.5 md:hidden" style={{borderColor:"var(--border)"}} role="search">
        <Search size={16}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search bayan…" aria-label="Search bayan" className="w-full bg-transparent text-sm outline-none"/>
      </form>
      {NAV.map(n=><div key={n.label} className="border-b py-1 last:border-0" style={{borderColor:"var(--border)"}}>
        <Link href={n.href} className="block px-2 py-2 text-sm font-extrabold tracking-wide">{n.label}</Link>
        {n.children&&<div className="flex flex-wrap gap-1.5 px-2 pb-2">{n.children.map(c=>
          <Link key={c.href+c.label} href={c.href} className="rounded-full border px-3 py-1.5 text-xs" style={{borderColor:"var(--border)",color:"var(--muted)"}}>{c.label}</Link>)}</div>}
      </div>)}
    </div>}
  </header>
  <nav className="liquid-glass fixed inset-x-3 bottom-[calc(.75rem+env(safe-area-inset-bottom))] z-40 rounded-full md:hidden" aria-label="Mobile">
    <div className="grid grid-cols-5 px-1">
      {[{label:"Home",href:"/",icon:Home},{label:"Bayan",href:"/bayanaat/waiz/maulana-shah-abdul-mateen-sahib",icon:Headphones},
        {label:"Live",href:"/#live",icon:Radio},{label:"Kobita",href:"/ashaars",icon:BookOpen},{label:"Books",href:"/books/category/bangla-books",icon:BookOpen}]
        .map((n,i)=>{const Icon=n.icon;const active=n.href==="/"?path==="/":path.startsWith(n.href.split("#")[0])&&n.href!=="/#live";return <Link key={n.label} href={n.href}
          className="flex flex-col items-center gap-0.5 py-2 text-[11px] font-semibold" style={{color:active?"var(--teal)":"var(--muted)"}}>
          <span className={i===2?"arch flex h-9 w-9 items-center justify-center text-white":""} style={i===2?{background:"linear-gradient(160deg,#26415a,#132232)",border:"1.5px solid #e6c67c"}:{}}><Icon size={i===2?17:20}/></span>{n.label}</Link>})}
    </div>
  </nav>
  </>;
}
