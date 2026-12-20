# AGENTS.md — khanqahbd-web

Modern redesign of khanqahbd.com. Next.js 16 (App Router) + React 19 + Tailwind 4 +
lucide-react. Deployed on Vercel (`sin1`); push = auto-deploy.

## Rules

- **No original function may be missing.** Preserve original routes exactly
  (`/bayanaat/category/[slug]/[[...page]]`, `/bayan/[id]`, `/search/[[...page]]`,
  `/ashaars/[[...rest]]` incl. `voice/`, `poet/`, `category/…/q/…`,
  `/books/category/[slug]/[[...page]]`, `/books/series/[series]/category/[slug]/[[...page]]`,
  `/documents/[lang]`, `/selected-bayanaat/[slug]` (+`/clips/[page]`),
  `/selected-bayanaat-list/[[...page]]`, `/cds/[[...rest]]`, `/asfaar`, `/ask-hazrat`, …).
  Full mapping in `SPEC.md` — update it when behaviour changes.
- **Before every commit, update README.md, AGENTS.md and SPEC.md** to match the change.
- **Banners:** keep every banner type (3 hero carousel banners from `home.banners`,
  header artwork, Home Banner `latestLandscape`, clip poster thumbnails, Malfuj
  posters, banners strip), presented in the new design (arch frames, teal-gold
  overlays, glass captions, lightbox). Download buttons ONLY where the original
  had them: Home Banner + Posters. Never on hero/header/clip banners.
- **Data:** real API only — `https://api.khanqahbd.com/v1/` via `src/lib/api.ts`
  (base override `KHANQAH_API_BASE`, see `src/lib/config.ts`). No bundle scraping /
  endpoint guessing. Server-side fetching, ISR (home 600s, lists 1800s) + short
  timeouts; pages must render when the API is down. Never invent content titles;
  fallbacks are only `src/data/books.json` (343 books, dead ids removed — do not
  re-add), the verified seed bayan 5302, and the 3 verified banner URLs.
  Live status polls `/api/on-air` (proxy) every 60s; stream
  `https://api.khanqahbd.com/live`, play only while ON AIR, append `?r=` on
  off→on transition. Subscribe/Ask Hazrat POST through `/api/subscribe` and
  `/api/ask-hazrat` proxies with validation — never submit test data upstream.
- **Design tokens:** deep teal `#063f3a/#0a5c50`, gold `#c9a227/#e3c565`, warm ivory
  `#faf6ec`; dark = deep green-charcoal + gold. Fonts: Poppins (English), Hind Siliguri
  (Bengali), Amiri (Arabic). English nav as original + Bengali subtitles. Mobile-first,
  symmetric layout, both themes polished. CSS variables in `src/app/globals.css`
  (`--bg/--surface/--text/--muted/--border/--teal/--gold`) — use them, don't hard-code
  light-only colours.
- **Audio:** one global player (`PlayerProvider` in `src/components/chrome.tsx`) for
  rows, details and live. Keep speed/share/download/next-prev/MediaSession.
- Countdown: compute next occurrence of API `next-majlis` day+time in Asia/Dhaka
  (ignore buggy `secondsLeft`); fallback schedule Tue 16:30 "After Asar", Fri 13:00,
  monthly 2nd Thursday 16:30. Don't regress to the original buggy countdown.
- Verify `npm run build` passes before pushing.
- **Banners must be shown clean and whole:** no text, gradient, caption or button over any banner image (hero, Home Banner, banner strip, posters). Titles/CTAs go below the banner; the Home Banner download is a small button in the caption row below the image. Original logo (`khanqahbd.com/assets/images/logo.png`) and header name artwork (`hazrat-shaikh-name.png`, `khalifa-mijaaz-e-bait.png`, `hazrat-wala-name.png`) are restored in header/footer/home — do not replace them with invented marks.
- Mobile optimisation (2026-12-20): compact header/logo, full-bleed clean hero banner, stacked CTAs, 44px touch targets, 16px inputs (no iOS zoom), player controls visible on mobile above bottom nav, footer clearance for bottom nav, snap rails, tighter section spacing/grids, reduced-motion support.
- Equal-height cards (2026-12-20 user correction): every card grid/rail uses h-full flex columns, fixed image aspect, two-line title reserve and mt-auto footers so mobile cards in a row are the same size. Header logo is flex-none with explicit square size so desktop nav/search can never squeeze it out.
- Banners section removed from home (2026-12-20 user request): no separate "Banners / ব্যানারসমূহ" strip; hero carousel banners and the Home Banner remain.
- Mobile card uniformity round 2: stacked home cards (live/countdown, contact/app/search, subscribe/ask) share fixed mobile min-heights; audio-list rows have a single fixed meta line; book/clip cards always reserve author/meta lines.
- Redesign in hazratferozmemon.org style (2026-12-20 user request, code+visual inspected): ink navy #132232 + antique gold #c39a3f + pale blue-grey #eef1f5, slate utility bar, centred calligraphy masthead (original logo/name artwork), sticky navy nav with green Live pill, clean full-bleed banner carousel, editorial intro card, navy live panel, numbered quick-access tiles, gold-rule eyebrow section headings, numbered 01 audio rows with navy play buttons, navy page heads/footer/bottom nav/player. All functions, clean banners, logo, equal mobile cards preserved.
- Scaling pass (2026-12-20): container widened to 1400px with fluid gutters, fluid root font (15.5px phone / 16px / 17px ≥1800px), masthead/intro/section/page headings re-proportioned.
- Exact hazratferozmemon.org/en layout (2026-12-20): utility bar, calligraphy masthead, sticky navy nav, full-bleed banner carousel with arrows/pill dots, wide navy live panel (next majlis + countdown | green-ring play | schedule), quick-access tiles, navy search band, explore anchor strip, Bayanaat & Majalis numbered-card columns, Latest Clips, Deeni Safar, Kobita & Ashaar two columns, Featured Books on gold shelf line, Zikr & Malfuzat, Posters, app promo, navy Visit panel, Listen/Visit/Read footer. All khanqah functions/banners/logo/equal cards preserved.
- Mobile overflow fix (2026-12-20 user screenshots): html/body overflow-x clip + max-width 100vw, grid children min-width 0, utility-bar truncate min-w-0, masthead/footer overflow hidden, hero/books negative margins removed.
