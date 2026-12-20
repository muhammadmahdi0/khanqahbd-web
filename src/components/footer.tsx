import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, MessageCircle, Send, Smartphone } from "lucide-react";
import { NAV, SITE } from "@/lib/site";
import { SubscribeForm } from "./forms";
export default function Footer(){
  return <footer className="pattern mt-16 overflow-hidden text-white" style={{background:"linear-gradient(160deg,#132232,#040c16)"}}>
    <div className="mx-auto grid max-w-[1400px] gap-8 px-4 py-10 sm:px-5 md:grid-cols-2 md:py-12 lg:grid-cols-4 lg:px-8">
      <div>
        <span className="inline-flex items-center rounded-2xl bg-white px-3 py-2"><Image src={SITE.logo} alt="Khanqah Imdadia Ashrafia Akhtaria logo" width={100} height={99} className="h-12 w-12 flex-none object-contain"/></span>
        <p className="mt-3 text-lg font-extrabold tracking-wide">KHANQAH<span style={{color:"#e6c67c"}}>BD</span></p>
        <p className="mt-1 text-xs font-bold uppercase tracking-widest text-white/70">{SITE.khanqah}</p>
        <p className="mt-4 text-sm leading-relaxed text-white/80">{SITE.hazrat} — teachings for Tazkia-e-Nafs: bayan, kobita, books and live majlis.</p>
        <p className="ar mt-3 text-lg" style={{color:"#e6c67c"}}>تزکیۂ نفس</p>
      </div>
      <nav aria-label="Footer">
        <p className="mb-3 text-sm font-extrabold uppercase tracking-widest" style={{color:"#e6c67c"}}>Listen</p>
        <ul className="space-y-2 text-sm text-white/85">
          {NAV.map(n=><li key={n.label}><Link className="hover:text-[#e6c67c]" href={n.href}>{n.label}</Link></li>)}
          <li><Link className="hover:text-[#e6c67c]" href="/asfaar">DEENI SAFAR</Link></li>
          <li><Link className="hover:text-[#e6c67c]" href="/selected-bayanaat-list">SELECTED BAYANAAT</Link></li>
          <li><Link className="hover:text-[#e6c67c]" href="/cds">CDS</Link></li>
          <li><Link className="hover:text-[#e6c67c]" href="/ask-hazrat">ASK HAZRAT</Link></li>
        </ul>
      </nav>
      <div>
        <p className="mb-3 text-sm font-extrabold uppercase tracking-widest" style={{color:"#e6c67c"}}>Visit</p>
        <ul className="space-y-3 text-sm text-white/85">
          <li className="flex gap-2"><MapPin size={16} className="mt-0.5 flex-none"/>{SITE.address}</li>
          <li><a className="flex gap-2 hover:text-[#e6c67c]" href={SITE.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp {SITE.whatsappLabel}</a></li>
          <li><a className="flex gap-2 hover:text-[#e6c67c]" href={SITE.telegram} target="_blank" rel="noreferrer"><Send size={16}/> Telegram @KhanqahBD</a></li>
          <li><a className="flex gap-2 hover:text-[#e6c67c]" href={`mailto:${SITE.email}`}><Mail size={16}/> {SITE.email}</a></li>
        </ul>
      </div>
      <div>
        <p className="mb-3 text-sm font-extrabold uppercase tracking-widest" style={{color:"#e6c67c"}}>Read &amp; App</p>
        <div className="space-y-2.5">
          <a href={SITE.play} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-white/25 px-4 py-3 text-sm font-semibold hover:border-[#e6c67c]">
            <Smartphone size={18}/> Get it on Google Play</a>
          <a href={SITE.appStore} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-white/25 px-4 py-3 text-sm font-semibold hover:border-[#e6c67c]">
            <Smartphone size={18}/> Download on the App Store</a>
        </div>
        <p className="mb-2 mt-6 text-sm font-extrabold uppercase tracking-widest" style={{color:"#e6c67c"}}>Subscribe</p>
        <SubscribeForm compact/>
        <ul className="mt-5 space-y-2 text-sm text-white/85">
          <li><Link href="/" className="hover:text-[#e6c67c]">Home</Link></li>
          <li><a href={`mailto:${SITE.email}`} className="hover:text-[#e6c67c]">Support</a></li>
          <li><Link href="/privacy-policy" className="hover:text-[#e6c67c]">Privacy Policy</Link></li>
        </ul>
      </div>
    </div>
    <div className="border-t border-white/15 px-4 pb-[calc(6rem+env(safe-area-inset-bottom))] pt-5 text-center text-xs text-white/65 md:pb-5">
      © {new Date().getFullYear()} {SITE.khanqah} · KhanqahBD
    </div>
  </footer>;
}
