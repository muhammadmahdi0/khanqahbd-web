import Link from "next/link";
import Image from "next/image";
import { Info, MailQuestion } from "lucide-react";
import { getFallbackBooks, getHome, getNextMajlis, KNOWN_BANNERS, type Item } from "@/lib/api";
import { AudioList, ClipGrid, NumberedCard, PosterGrid, SectionHead } from "@/components/ui";
import { AppPromo, ContactAppSearch, ExploreStrip, Hero, LiveAndCountdown, QuickAccess, QuoteBanner, SafarList, SearchBand, VisitPanel } from "@/components/home";
import { PopupModal, SubscribeForm } from "@/components/forms";

export const revalidate = 600;

function Section({ title, bn, desc, href, items, detailBase = "/bayan" }: {
  title: string; bn?: string; desc?: string; href: string; items: Item[]; detailBase?: string;
}) {
  return <section className="mt-9 md:mt-12">
    <SectionHead title={title} bn={bn} desc={desc} href={href} />
    {items.length ? <AudioList items={items} detailBase={detailBase} />
    : <div className="card flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          Latest {title.toLowerCase()} will appear here as soon as live data connects.</p>
        <Link href={href} className="btn btn-ghost !py-2 text-xs uppercase tracking-widest">View More</Link>
      </div>}
  </section>;
}

export default async function Home() {
  const [home, nextMajlisApi] = await Promise.all([
    getHome().catch(() => null),
    getNextMajlis().catch(() => null),
  ]);
  const banners = home?.banners?.length ? home.banners : KNOWN_BANNERS;
  const books = home?.books?.length ? home.books
    : getFallbackBooks("bangla-books").concat(getFallbackBooks("urdu-books")).slice(0, 12);
  const cat = (s: string) => `/bayanaat/category/${s}`;
  return <>
    {home?.popup?.image && <PopupModal image={home.popup.image} link={home.popup.link} />}
    <Hero banners={banners} />
    {home?.infoMessage && <div className="card mt-5 flex items-start gap-3 px-5 py-4" role="note"
      style={{ borderColor: "var(--gold)" }}>
      <Info size={19} className="mt-0.5 flex-none" style={{ color: "var(--gold)" }} />
      <p className="bn text-sm leading-relaxed" dir="auto">{home.infoMessage}</p>
    </div>}
    <LiveAndCountdown live={false} url="https://api.khanqahbd.com/live"
      nextMajlis={nextMajlisApi ?? home?.nextMajlis ?? null} />
    <QuickAccess />
    <SearchBand />
    <ExploreStrip />
    <QuoteBanner doc={home?.latestLandscape ?? null} />

    <section id="bayanaat" className="mt-10 scroll-mt-24 md:mt-14">
      <SectionHead title="Bayanaat and Majalis" bn="বয়ান ও মজলিস" href="/bayanaat/waiz/maulana-shah-abdul-mateen-sahib" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <NumberedCard title="Juma Lectures" bn="জুমার বয়ান" desc="Before & After Juma"
          href={cat("juma-bayan")} items={home?.jumaBayan ?? []} />
        <NumberedCard title="Khanqah Majalis" bn="খানকাহ মজলিস"
          href={cat("khanqah-majlis")} items={home?.khanqahMajalis ?? []} />
        <NumberedCard title="Monthly Ijtima" bn="মাসিক ইজতেমা"
          href={cat("mashik-ijtima")} items={home?.ijtimaBayan ?? []} />
        <NumberedCard title="Weekly Majalis" bn="সাপ্তাহিক মজলিস" desc="Tuesday Majlis"
          href={cat("tuesday-majlis")} items={home?.tuesdayMajalis ?? []} />
        <NumberedCard title="Important Lectures" bn="গুরুত্বপূর্ণ বয়ান"
          href={cat("important-audios")} items={home?.importantMajalis ?? []} />
        <NumberedCard title="Urdu Bayan" bn="উর্দু বয়ান"
          href={cat("urdu-bayan")} items={home?.urduBayan ?? []} />
      </div>
    </section>

    <section id="clips" className="mt-10 scroll-mt-24 md:mt-14">
      <SectionHead title="Latest Clips" bn="ছোট ক্লিপ" href="/clips/category/mp4-clips" />
      {home?.clips?.length ? <ClipGrid items={home.clips.slice(0, 10)} />
      : <div className="card flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <p className="text-sm" style={{ color: "var(--muted)" }}>Mp4 clips will appear here as soon as live data connects.</p>
          <Link href="/clips/category/mp4-clips" className="btn btn-ghost !py-2 text-xs uppercase tracking-widest">View More</Link>
        </div>}
    </section>

    <section id="safar" className="mt-10 scroll-mt-24 md:mt-14">
      <SectionHead title="Deeni Safar" bn="দ্বীনি সফর" desc="Safar lectures and journeys" href="/asfaar" />
      <SafarList items={home?.asfaars} />
      <div className="mt-4">
        <NumberedCard title="Safar Lectures" bn="সফরের বয়ান" href={cat("safar-bayan")} items={home?.safarBayan ?? []} />
      </div>
    </section>

    <section className="mt-10 md:mt-14">
      <SectionHead title="Kobita & Ashaar" bn="কবিতা ও আশআর" href="/ashaars" />
      <div className="grid gap-4 lg:grid-cols-2">
        <NumberedCard title="Bangla Kobita" bn="বাংলা কবিতা" href={cat("bangla-kobita")}
          items={home?.ashaars ?? []} detailBase="/ashaar" />
        <NumberedCard title="Urdu Ashaar" bn="উর্দু আশআর" href={cat("urdu-ashar")}
          items={home?.urduAshar ?? []} detailBase="/ashaar" />
      </div>
    </section>

    <section id="books" className="mt-10 scroll-mt-24 md:mt-14">
      <SectionHead title="Featured Books" bn="কিতাব" desc="Bangla · Urdu · English" href="/books/category/bangla-books" />
      <div className="no-scrollbar -mx-3 flex snap-x gap-4 overflow-x-auto px-3 pb-3 sm:-mx-5 sm:px-5 lg:-mx-8 lg:px-8"
        style={{ borderBottom: "2px solid var(--gold)" }}>
        {books.map((b) => <article key={b.id} className="flex w-36 flex-none snap-start flex-col sm:w-40">
          <a href={b.file ? `https://docs.google.com/viewer?url=${encodeURIComponent(b.file)}` : undefined}
            target="_blank" rel="noreferrer" className="relative block aspect-[3/4] overflow-hidden rounded-md shadow-lg transition hover:-translate-y-1" aria-label={`Read ${b.title}`}
            style={{ background: "linear-gradient(165deg,#1d344c,#132232)" }}>
            {b.image && <Image src={b.image} alt={`Cover of ${b.title}`} fill sizes="160px" className="object-cover" />}
          </a>
          <p className="line-clamp-2 min-h-[3.4rem] px-1 pt-3 text-sm font-bold leading-snug" title={b.title}>{b.title}</p>
        </article>)}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {[["MORE BOOKS — BANGLA", "bangla-books"], ["URDU", "urdu-books"], ["ENGLISH", "english-books"]].map(([l, s]) =>
          <Link key={s} href={`/books/category/${s}`} className="btn btn-teal !py-2 text-xs tracking-widest">{l}</Link>)}
      </div>
    </section>

    <section className="mt-10 md:mt-14">
      <SectionHead title="Zikr & Malfuzat" bn="যিকির ও মালফুজাত" href={cat("zikr-majlis")} />
      <div className="grid gap-4 lg:grid-cols-2">
        <NumberedCard title="Zikr Majalis" bn="যিকির মজলিস" href={cat("zikr-majlis")} items={home?.zikrMajalis ?? []} />
        <NumberedCard title="Malfuzat" bn="মালফুজাত" href={cat("malfuzat")} items={home?.malfuzat ?? []} />
      </div>
    </section>

    <section id="posters" className="mt-10 scroll-mt-24 md:mt-14">
      <SectionHead title="Posters" bn="পোস্টার" href="/documents/bangla" />
      {home?.docs?.length ? <PosterGrid items={home.docs.slice(0, 8)} /> : null}
    </section>

    <ContactAppSearch />
    <AppPromo />
    <VisitPanel />

    <section className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2">
      <div className="pattern flex h-full min-h-[12rem] flex-col rounded-[20px] p-5 text-white md:min-h-0 md:p-8"
        style={{ background: "linear-gradient(140deg,#132232,#26415a)" }}>
        <h2 className="text-xl font-extrabold">Subscribe for Updates</h2>
        <p className="bn mt-1.5 text-sm text-white/80">নতুন বয়ান ও মজলিসের খবর ইমেইলে পেতে সাবস্ক্রাইব করুন।</p>
        <div className="mt-4"><SubscribeForm compact /></div>
      </div>
      <div className="card flex h-full min-h-[12rem] flex-col justify-center p-5 md:min-h-0 md:p-8">
        <h2 className="flex items-center gap-2 text-xl font-extrabold">
          <MailQuestion style={{ color: "var(--gold)" }} /> Ask Hazrat
          <span className="bn text-base" style={{ color: "var(--gold)" }}>হযরতকে প্রশ্ন করুন</span>
        </h2>
        <p className="mt-1.5 text-sm" style={{ color: "var(--muted)" }}>
          Send your Islahi question to Hazrat Maulana Shah Abdul Matin Bin Hussain Sahib (db).</p>
        <Link href="/ask-hazrat" className="btn btn-teal mt-4 self-start">Ask a Question</Link>
      </div>
    </section>
  </>;
}
