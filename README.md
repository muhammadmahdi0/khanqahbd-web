# KhanqahBD — Modern Redesign

A modern, mobile-first redesign of [khanqahbd.com](https://khanqahbd.com) — bayan, live
majlis, kobita/ashaar, books and posters of Hazrat Maulana Shah Abdul Matin Bin Hussain
Sahib (db), Khanqah Imdadia Ashrafia Akhtaria, Dhaka. Every function and route of the
original site is preserved (see `SPEC.md`); the look is new: deep teal-emerald + gold on
warm ivory, arch (mihrab) shapes, Islamic geometric pattern, dark + light modes.

## Run / deploy

```bash
npm install
npm run dev     # local development
npm run build   # production build
npm start
```

Deployed on **Vercel** (region `sin1`, see `vercel.json`) — pushing to GitHub auto-deploys.

## Data layer — real KhanqahBD API

All content comes from the site's real API, **`https://api.khanqahbd.com/v1/`**
(verified live 2026-12-20). Override the base with env `KHANQAH_API_BASE`
(no trailing slash). `src/lib/api.ts` fetches server-side only, with ISR
(home/next-majlis 600s, lists 1800s), short timeouts, and never throws —
pages render with graceful empty states if the API is down.

| Endpoint | Used for |
|---|---|
| `GET home` | Every homepage section in one fetch: juma/ijtima/khanqah/safar/important/tuesday bayan, clips, asfaars, urdu bayan, bangla kobita, urdu ashaar, books, zikr, malfuzat, posters (`docs`), 3 hero `banners`, Home Banner (`latestLandscape`), `popup`, `infoMessage`, `nextMajlis` |
| `GET on-air` | Live status; stream is `https://api.khanqahbd.com/live`. Polled every 60s in the browser via the `/api/on-air` route-handler proxy (no CORS); play is only enabled while ON AIR |
| `GET next-majlis` | Next majlis title/location/day/time; countdown computed correctly to the next occurrence in Asia/Dhaka (the API `secondsLeft` is buggy and ignored) |
| `GET bayan?category=\|waiz=\|q=&page=` · `GET bayan/{id}` | Category lists, All Bayan, search (30/page, real totals), bayan detail; "New" mark within 4 days |
| `GET clip?category=&page=` · `GET clip/{id}` | Mp4 clips + Urdu clips, clip detail |
| `GET ashar?q=&voice=&category=&poet=&page=` · `GET ashar/{id}` | Kobita list/detail; filters from `ashar-voice`, `ashar-category`, `ashar-poet` |
| `GET book?category=&series=&page=&limit=` | Books with real pagination; filters from `book-category` (6 languages) + `book-series` (7 series). Book search filters by title server-side over `limit=500` (API ignores `q`) |
| `GET document?category=&page=` | Posters (bangla/urdu/english) + PDF documents |
| `GET category/{slug}` · `GET waiz/{slug}` | Category/waiz headings + audio/clip counts |
| `GET category?asfaar=1` · `GET category?image=1&…` | Deeni Safar list · Selected Bayanaat list |
| `GET cd?category=&page=` | CDs route (currently empty upstream) |
| `POST subscribe {email}` · `POST ask-hazrat {…}` | Via `/api/subscribe` and `/api/ask-hazrat` route-handler proxies with validation |

Normalisation: `file=url`, `image=thumbnailUrl\|coverUrl\|bannerUrl`,
`voice=voiceName`, `poet=poetName`, clip `length` seconds → `mm:ss`,
`http://` khanqahbd URLs forced to `https://`.

**Fallbacks (API unreachable only):** books from `src/data/books.json`
(343 verified KhanqahBD books, dead ids removed), one verified example bayan,
and the 3 verified hero banner URLs. No invented titles are ever shown.

## Features

- Hero carousel with all 3 original banners (link chip when a banner has a link),
  banners strip with lightbox, Home Banner (`latestLandscape`) with download —
  download buttons only on Home Banner + Posters, never on hero/clip banners
- Info message box + announcement popup (shown once, remembered in localStorage)
- Live Broadcasting with ON AIR/OFFAIR badge, 60s status polling, correct
  next-majlis countdown, Schedule & Map modal (Google Maps embed)
- Global sticky audio player: play/pause, seek, speed, volume/mute, queue
  next/prev, download, share, MediaSession — every audio row, detail and live
- Search in header on every page (`/search?q=`), bayan categories + pagination,
  Urdu/selected bayanaat audios+clips tabs with counts, Mp4 clip grid + video
  detail, Kobita search/voice/category/poet filters, Books with 6-language +
  7-series filters, in-books search, titles under covers, Google-viewer Read +
  direct Download, Posters lightbox + PDF documents, Deeni Safar with counts,
  Selected Bayanaat list, CDs, Subscribe (home + footer), Ask Hazrat form,
  Privacy Policy
- Bayan/kobita detail share: WhatsApp, Telegram, Facebook, copy link
- Sticky glass header with dropdowns, mobile drawer + bottom nav, dark/light
  toggle, SEO/OG metadata, PWA manifest
- Banners are shown clean and whole — no overlay text/gradient/buttons; titles and CTAs sit below the hero banner, Home Banner download is in its caption row. Original logo + header name artwork restored from khanqahbd.com/assets/images/.
- Mobile optimisation (2026-12-20): compact header/logo, full-bleed clean hero banner, stacked CTAs, 44px touch targets, 16px inputs (no iOS zoom), player controls visible on mobile above bottom nav, footer clearance for bottom nav, snap rails, tighter section spacing/grids, reduced-motion support.
- Equal-height cards (2026-12-20 user correction): every card grid/rail uses h-full flex columns, fixed image aspect, two-line title reserve and mt-auto footers so mobile cards in a row are the same size. Header logo is flex-none with explicit square size so desktop nav/search can never squeeze it out.
- Banners section removed from home (2026-12-20 user request): no separate "Banners / ব্যানারসমূহ" strip; hero carousel banners and the Home Banner remain.
- Mobile card uniformity round 2: stacked home cards (live/countdown, contact/app/search, subscribe/ask) share fixed mobile min-heights; audio-list rows have a single fixed meta line; book/clip cards always reserve author/meta lines.
- Redesign in hazratferozmemon.org style (2026-12-20 user request, code+visual inspected): ink navy #132232 + antique gold #c39a3f + pale blue-grey #eef1f5, slate utility bar, centred calligraphy masthead (original logo/name artwork), sticky navy nav with green Live pill, clean full-bleed banner carousel, editorial intro card, navy live panel, numbered quick-access tiles, gold-rule eyebrow section headings, numbered 01 audio rows with navy play buttons, navy page heads/footer/bottom nav/player. All functions, clean banners, logo, equal mobile cards preserved.
- Scaling pass (2026-12-20): container widened to 1400px with fluid gutters, fluid root font (15.5px phone / 16px / 17px ≥1800px), masthead/intro/section/page headings re-proportioned.
- Exact hazratferozmemon.org/en layout (2026-12-20): utility bar, calligraphy masthead, sticky navy nav, full-bleed banner carousel with arrows/pill dots, wide navy live panel (next majlis + countdown | green-ring play | schedule), quick-access tiles, navy search band, explore anchor strip, Bayanaat & Majalis numbered-card columns, Latest Clips, Deeni Safar, Kobita & Ashaar two columns, Featured Books on gold shelf line, Zikr & Malfuzat, Posters, app promo, navy Visit panel, Listen/Visit/Read footer. All khanqah functions/banners/logo/equal cards preserved.
- Mobile overflow fix (2026-12-20 user screenshots): html/body overflow-x clip + max-width 100vw, grid children min-width 0, utility-bar truncate min-w-0, masthead/footer overflow hidden, hero/books negative margins removed.
