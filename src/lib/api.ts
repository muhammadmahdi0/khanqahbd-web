import booksData from "@/data/books.json";
import { apiBase, LIVE_STREAM_URL } from "./config";

export type Item = {
  id: string; title: string; date?: string; size?: string; views?: string;
  file?: string; image?: string; category?: string; voice?: string; poet?: string;
  details?: string; duration?: string; author?: string; language?: string;
  isNew?: boolean; link?: string; slug?: string; count?: number;
};
export type ListResult = {
  items: Item[]; total?: number; totalPages?: number; lastPage?: number;
  source: "api" | "fallback" | "empty";
};
export type Banner = { image: string; link?: string | undefined; width?: number | undefined; height?: number | undefined };
export type SafarItem = { title: string; slug: string; audiosCount?: number | undefined };
export type NextMajlis = {
  day?: string; title?: string; location?: string; address?: string;
  date?: string; time?: string; secondsLeft?: number;
};
export type HomeData = {
  jumaBayan: Item[]; ijtimaBayan: Item[]; khanqahMajalis: Item[]; safarBayan: Item[];
  importantMajalis: Item[]; tuesdayMajalis: Item[]; clips: Item[]; asfaars: SafarItem[];
  urduBayan: Item[]; ashaars: Item[]; urduAshar: Item[]; books: Item[];
  zikrMajalis: Item[]; malfuzat: Item[]; docs: Item[]; banners: Banner[];
  latestLandscape: Item | null; popup: { image: string; link?: string } | null;
  infoMessage: string; nextMajlis: NextMajlis | null; selectedBayanaat: Item[];
};

const empty: ListResult = { items: [], source: "empty" };

/* ---------- low-level fetch: timeout + ISR, never throws ---------- */
async function apiGet(path: string, revalidate = 1800): Promise<Record<string, unknown> | null> {
  try {
    const r = await fetch(`${apiBase()}/${path}`, {
      signal: AbortSignal.timeout(8000),
      next: { revalidate },
      headers: { accept: "application/json" },
    });
    if (!r.ok) return null;
    const j = await r.json().catch(() => null);
    return j && typeof j === "object" ? (j as Record<string, unknown>) : null;
  } catch { return null; }
}

/* ---------- normalisation of the real v1 payloads ---------- */
export function httpsUrl(v: unknown): string | undefined {
  if (typeof v !== "string" || !v) return undefined;
  let u = v.trim();
  if (u.startsWith("//")) u = "https:" + u;
  if (/^http:\/\/(api\.)?khanqahbd\.com/i.test(u)) u = u.replace(/^http:/i, "https:");
  if (u.startsWith("/storage")) return "https://api.khanqahbd.com" + u;
  if (u.startsWith("storage/")) return "https://api.khanqahbd.com/" + u;
  if (u.startsWith("/")) return "https://api.khanqahbd.com" + u;
  return u;
}
const str = (v: unknown) => (v === undefined || v === null || v === "" ? undefined : String(v));
const nameOf = (v: unknown): string | undefined => {
  if (!v) return undefined;
  if (typeof v === "string") return v;
  if (typeof v === "object") {
    const o = v as Record<string, unknown>;
    return str(o.name ?? o.title ?? o.slug);
  }
  return String(v);
};
function durationOf(v: unknown): string | undefined {
  if (v === undefined || v === null || v === "") return undefined;
  const s = String(v).trim();
  if (/^[\d.]+$/.test(s)) {
    const sec = Math.round(Number(s));
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), x = sec % 60;
    return h ? `${h}:${String(m).padStart(2, "0")}:${String(x).padStart(2, "0")}`
             : `${m}:${String(x).padStart(2, "0")}`;
  }
  return s;
}
function isNewDate(date?: string): boolean {
  if (!date) return false;
  const t = Date.parse(date);
  if (isNaN(t)) return false;
  const diff = Date.now() - t;
  return diff >= -864e5 && diff <= 4 * 864e5; // original "new" mark: within 4 days
}
export function toItem(raw: unknown): Item | null {
  if (!raw || typeof raw !== "object") return null;
  const o = raw as Record<string, unknown>;
  const id = o.id ?? o.slug;
  const title = str(o.title ?? o.name);
  if (id === undefined && !title) return null;
  const cats = Array.isArray(o.categories) ? o.categories : [];
  const date = str(o.date ?? o.createdAtUtc ?? o.created_at ?? o.createdAt);
  return {
    id: String(id ?? title),
    title: title ?? `Item ${id}`,
    slug: str(o.slug),
    date,
    size: str(o.size),
    views: str(o.views),
    duration: durationOf(o.length ?? o.duration),
    file: httpsUrl(o.url ?? o.file ?? o.audio ?? o.pdf),
    image: httpsUrl(o.thumbnailUrl ?? o.coverUrl ?? o.bannerUrl ?? o.imageUrl ?? o.image),
    category: cats.map(nameOf).filter(Boolean).join(", ") || nameOf(o.category),
    voice: str(o.voiceName) || nameOf(o.voice) || nameOf(o.waiz),
    poet: str(o.poetName) || nameOf(o.poet),
    details: str(o.details ?? o.description),
    author: str(o.author),
    link: httpsUrl(o.link),
    isNew: isNewDate(date),
    count: typeof o.audiosCount === "number" ? o.audiosCount : undefined,
  };
}
const toItems = (v: unknown): Item[] =>
  Array.isArray(v) ? v.map(toItem).filter((x): x is Item => !!x) : [];
function listOf(json: Record<string, unknown> | null): ListResult | null {
  if (!json) return null;
  const total = typeof json.total === "number" ? json.total : undefined;
  const totalPages = typeof json.totalPages === "number" ? json.totalPages : undefined;
  return { items: toItems(json.data), total, totalPages, lastPage: totalPages, source: "api" };
}
const qs = (o: Record<string, string | number | undefined>) => {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(o)) if (v !== undefined && v !== "") p.set(k, String(v));
  const s = p.toString();
  return s ? `?${s}` : "";
};

/* ---------- seeded, verified-real fallback (only when API unreachable) ---------- */
export const SEED_BAYAN: Item = {
  id: "5302",
  title: "4-12-2026 Byakhya Rf Peyechi Tomay After Juma",
  date: "2026-12-04", duration: "18:24", category: "Juma Bayan",
  file: "https://api.khanqahbd.com/storage/bayan/2026-December/4-12-2026_Byakhya_Rf_Peyechi_Tomay_After_Juma-8057.mp3",
};
export const KNOWN_BANNERS: Banner[] = [
  "https://api.khanqahbd.com/storage/others/5ea82a75bb308-banner-1.jpg",
  "https://api.khanqahbd.com/storage/others/5ea82a865d712-banner-2.jpg",
  "https://api.khanqahbd.com/storage/others/5ea82a908e829-banner-3.jpg",
].map((image) => ({ image }));

/* ---------- home (one fetch feeds every homepage section) ---------- */
export async function getHome(): Promise<HomeData | null> {
  const json = await apiGet("home", 600);
  const d = json?.data as Record<string, unknown> | undefined;
  if (!d || typeof d !== "object") return null;
  const banners: Banner[] = (Array.isArray(d.banners) ? d.banners : [])
    .map((b): Banner | null => {
      const o = (b ?? {}) as Record<string, unknown>;
      const image = httpsUrl(o.image ?? o.url ?? o.bannerUrl);
      return image ? { image, link: httpsUrl(o.link), width: Number(o.width) || undefined, height: Number(o.height) || undefined } : null;
    })
    .filter((x): x is Banner => !!x);
  const popupRaw = d.popup as Record<string, unknown> | null;
  const popupImage = popupRaw ? httpsUrl(popupRaw.image ?? popupRaw.url ?? popupRaw.bannerUrl) : undefined;
  return {
    jumaBayan: toItems(d.jumaBayan),
    ijtimaBayan: toItems(d.ijtimaBayan),
    khanqahMajalis: toItems(d.khanqahMajalis),
    safarBayan: toItems(d.safarBayan),
    importantMajalis: toItems(d.importantMajalis),
    tuesdayMajalis: toItems(d.tuesdayMajalis),
    clips: toItems(d.clips),
    asfaars: (Array.isArray(d.asfaars) ? d.asfaars : [])
      .map((a): SafarItem | null => {
        const o = (a ?? {}) as Record<string, unknown>;
        return o.title && o.slug
          ? { title: String(o.title), slug: String(o.slug), audiosCount: Number(o.audiosCount) || undefined }
          : null;
      })
      .filter((x): x is SafarItem => !!x),
    urduBayan: toItems(d.urduBayan),
    ashaars: toItems(d.ashaars),
    urduAshar: toItems(d.urduAshar),
    books: toItems(d.books),
    zikrMajalis: toItems(d.zikrMajalis),
    malfuzat: toItems(d.malfuzat),
    docs: toItems(d.docs),
    banners: banners.length ? banners : KNOWN_BANNERS,
    latestLandscape: toItem(d.latestLandscape),
    popup: popupImage ? { image: popupImage, link: httpsUrl(popupRaw?.link ?? popupRaw?.url) } : null,
    infoMessage: str(d.infoMessage) ?? "",
    nextMajlis: (d.nextMajlis as NextMajlis) ?? null,
    selectedBayanaat: toItems(d.selectedBayanaat),
  };
}

/* ---------- live + next majlis ---------- */
export async function getOnAir(): Promise<{ live: boolean; url: string }> {
  try {
    const r = await fetch(`${apiBase()}/on-air`, {
      signal: AbortSignal.timeout(5000), cache: "no-store",
      headers: { accept: "application/json" },
    });
    if (r.ok) {
      const j = await r.json().catch(() => null);
      return { live: j?.data?.status === true, url: LIVE_STREAM_URL };
    }
  } catch { /* fall through */ }
  return { live: false, url: LIVE_STREAM_URL };
}
export async function getNextMajlis(): Promise<NextMajlis | null> {
  const json = await apiGet("next-majlis", 600);
  const d = json?.data as NextMajlis | undefined;
  return d && typeof d === "object" ? d : null;
}

/* ---------- bayan ---------- */
export async function getCategory(slug: string, page = 1): Promise<ListResult> {
  const r = listOf(await apiGet(`bayan${qs({ category: slug, page })}`));
  if (r) return r;
  if (slug === "juma-bayan" && page === 1) return { items: [SEED_BAYAN], source: "fallback" };
  return empty;
}
export async function getAllBayan(waiz: string, page = 1): Promise<ListResult> {
  const r = listOf(await apiGet(`bayan${qs({ waiz, page })}`));
  return r ?? (page === 1 ? { items: [SEED_BAYAN], source: "fallback" } : empty);
}
export async function getBayan(id: string): Promise<Item | null> {
  const json = await apiGet(`bayan/${encodeURIComponent(id)}`);
  return toItem(json?.data) ?? (id === SEED_BAYAN.id ? SEED_BAYAN : null);
}
export async function searchBayan(q: string, page = 1): Promise<ListResult> {
  if (!q.trim()) return empty;
  const r = listOf(await apiGet(`bayan${qs({ q, page })}`));
  if (r) return r;
  return SEED_BAYAN.title.toLowerCase().includes(q.toLowerCase()) && page === 1
    ? { items: [SEED_BAYAN], source: "fallback" } : empty;
}
export async function getCategoryInfo(slug: string): Promise<{
  title?: string; slug: string; audiosCount?: number; clipsCount?: number; image?: string;
} | null> {
  const json = await apiGet(`category/${encodeURIComponent(slug)}`);
  const d = json?.data as Record<string, unknown> | undefined;
  if (!d || typeof d !== "object") return null;
  return {
    title: str(d.title ?? d.name), slug: str(d.slug) ?? slug,
    audiosCount: Number(d.audiosCount) || undefined,
    clipsCount: Number(d.clipsCount) || undefined,
    image: httpsUrl(d.imageUrl ?? d.image),
  };
}
export async function getWaiz(slug: string): Promise<{ title?: string } | null> {
  const json = await apiGet(`waiz/${encodeURIComponent(slug)}`);
  const d = json?.data as Record<string, unknown> | undefined;
  return d && typeof d === "object" ? { title: str(d.title ?? d.name) } : null;
}
export async function getAsfaars(page = 1): Promise<ListResult> {
  return listOf(await apiGet(`category${qs({ asfaar: 1, page })}`)) ?? empty;
}
export async function getSelectedList(page = 1): Promise<ListResult> {
  return listOf(await apiGet(
    `category${qs({ image: 1, order: "desc", sort: "created_at", page, limit: 1000 })}`,
  )) ?? empty;
}
export async function getCds(category = "", page = 1): Promise<ListResult> {
  return listOf(await apiGet(`cd${qs({ category: category || undefined, page })}`)) ?? empty;
}

/* ---------- clips ---------- */
export async function getClips(slug = "mp4-clips", page = 1): Promise<ListResult> {
  return listOf(await apiGet(`clip${qs({ category: slug, page })}`)) ?? empty;
}
export async function getClip(id: string): Promise<Item | null> {
  const json = await apiGet(`clip/${encodeURIComponent(id)}`);
  return toItem(json?.data);
}

/* ---------- kobita / ashaar ---------- */
export type FilterOption = { name: string; slug: string; itemsCount?: number | undefined };
const toOptions = (json: Record<string, unknown> | null): FilterOption[] =>
  (Array.isArray(json?.data) ? (json.data as unknown[]) : [])
    .map((v): FilterOption | null => {
      const o = (v ?? {}) as Record<string, unknown>;
      return o.name && o.slug
        ? { name: String(o.name), slug: String(o.slug), itemsCount: Number(o.itemsCount) || undefined }
        : null;
    })
    .filter((x): x is FilterOption => !!x);
export async function getAshaarFilters(): Promise<{
  voices: FilterOption[]; categories: FilterOption[]; poets: FilterOption[];
}> {
  const [v, c, p] = await Promise.all([
    apiGet("ashar-voice?limit=500"), apiGet("ashar-category?limit=500"), apiGet("ashar-poet?limit=500"),
  ]);
  const voices = toOptions(v), categories = toOptions(c);
  return {
    voices: voices.length ? voices : [{ name: "Maulana Rafiqul Islam", slug: "rafiq-ul-islam" }],
    categories: categories.length ? categories
      : [{ name: "Bangla", slug: "bangla" }, { name: "Urdu", slug: "urdu" }],
    poets: toOptions(p),
  };
}
export async function getAshaars(opts: {
  q?: string; voice?: string; category?: string; poet?: string; page?: number;
} = {}): Promise<ListResult> {
  return listOf(await apiGet(`ashar${qs({
    page: opts.page ?? 1, q: opts.q, voice: opts.voice,
    category: opts.category, poet: opts.poet,
  })}`)) ?? empty;
}
export async function getAshaar(id: string): Promise<Item | null> {
  const json = await apiGet(`ashar/${encodeURIComponent(id)}`);
  return toItem(json?.data);
}

/* ---------- books ---------- */
export type Book = Item & { pdf?: string; cover?: string };
const fallbackBooks: Book[] = (booksData as Record<string, string>[]).map((b) => ({
  id: String(b.id), title: b.title, author: b.author || undefined, category: b.category,
  cover: b.cover, image: b.cover, pdf: b.pdf, file: b.pdf, language: b.language,
}));
export function getFallbackBooks(lang?: string): Book[] {
  return lang ? fallbackBooks.filter((b) => b.language === lang) : fallbackBooks;
}
export async function getBookFilters(): Promise<{
  categories: FilterOption[]; series: FilterOption[];
}> {
  const [c, s] = await Promise.all([apiGet("book-category"), apiGet("book-series")]);
  const cats = toOptions(c), ser = toOptions(s);
  return {
    categories: cats.length ? cats : [
      { name: "Bangla Books", slug: "bangla-books" }, { name: "Urdu Books", slug: "urdu-books" },
      { name: "English Books", slug: "english-books" },
    ],
    series: ser.length ? ser : [{ name: "Small Books", slug: "small-books" }],
  };
}
const asBooks = (items: Item[], lang: string): Book[] =>
  items.map((i) => ({ ...i, pdf: i.file, cover: i.image, language: lang }));
export async function getBooks(
  lang: string, page = 1, q = "", series = "",
): Promise<ListResult & { items: Book[] }> {
  const per = 24;
  if (q.trim()) {
    // API ignores q for books: fetch the category wide and filter by title here.
    const wide = listOf(await apiGet(
      `book${qs({ category: lang, series: series || undefined, page: 1, limit: 500 })}`,
    ));
    const pool: Book[] = wide?.items.length ? asBooks(wide.items, lang) : getFallbackBooks(lang);
    const s = q.trim().toLowerCase();
    const all = pool.filter((b) =>
      b.title.toLowerCase().includes(s) || (b.author ?? "").toLowerCase().includes(s));
    const totalPages = Math.max(1, Math.ceil(all.length / per));
    return {
      items: all.slice((page - 1) * per, page * per), total: all.length,
      totalPages, lastPage: totalPages,
      source: wide?.items.length ? "api" : "fallback",
    };
  }
  const r = listOf(await apiGet(
    `book${qs({ category: lang, series: series || undefined, page, limit: per })}`,
  ));
  if (r) {
    if (r.items.length) return { ...r, items: asBooks(r.items, lang) };
    if ((r.total ?? 0) === 0) return { ...r, items: [] }; // true empty combo, not fallback
  }
  const all = getFallbackBooks(lang);
  const totalPages = Math.max(1, Math.ceil(all.length / per));
  return {
    items: all.slice((page - 1) * per, page * per), total: all.length,
    totalPages, lastPage: totalPages, source: "fallback",
  };
}

/* ---------- posters / documents ---------- */
export async function getDocuments(lang: string, page = 1): Promise<ListResult> {
  return listOf(await apiGet(`document${qs({ category: lang, page })}`)) ?? empty;
}
