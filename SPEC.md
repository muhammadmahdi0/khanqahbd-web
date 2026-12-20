# SPEC — original khanqahbd.com → redesign checklist

Identity: Hazrat Maulana Shah Abdul Matin Bin Hussain Sahib (db); titles Tarjuman-e-Akabir,
Shaikh-ul-Hadith, Shaikh-ul-Ulama, Arifbillah, Rumi-e-Zamana; Khalifa of Hazrat Maulana Shah
Hakeem Muhammad Akhtar Saheb رحمة الله عليه. Khanqah Imdadia Ashrafia Akhtaria, 44/6
DhalkaNagar, Ganderia, Dhaka 1204. WhatsApp +8801715801869, Telegram @KhanqahBD,
info@khanqahbd.com, Play `com.khanqahbd`, App Store id1537836388.

| Original | Redesign | Status |
|---|---|---|
| Nav HOME/BAYAN▾/SAFAR▾/RAMAZAN 2015–22▾/URDU/KOBITA/BOOKS▾(6)/POSTERS/ASK HAZRAT | Same nav + Ask Hazrat, glass header dropdowns + mobile drawer + bottom nav | ✅ |
| 3-slide hero carousel banners | All 3 `home.banners` in carousel, brown/green/blue treatments, dots, link chip | ✅ |
| Header/banner artwork | Hero + page-head banners, arch frames, teal-gold overlays | ✅ |
| Live Broadcasting OFFAIR player | OFFAIR/ON-AIR badge, 60s `on-air` polling via proxy; plays `api.khanqahbd.com/live` only ON AIR | ✅ |
| Next Majlis countdown (buggy) | Correct Asia/Dhaka countdown (Tue/Fri/monthly) | ✅ fixed |
| SCHEDULE & MAP modal | Same schedule text + Google Maps embed (Baitul Haque Jame Masjid) | ✅ |
| Contact Us + Get Mobile App | Cards: WhatsApp/Telegram/email, Play + App Store | ✅ |
| Homepage-only search | Header search on every page + home search card → `/search?q=` | ✅ improved |
| Bengali quote Home Banner + download | `latestLandscape` banner, click opens file, download kept | ✅ |
| 15 home sections + VIEW MORE | All 15 in original order (Juma→Posters), latest items + View More | ✅ |
| Deeni Safar numbered list → /asfaar | Real `asfaars` with audio counts, numbered arch cards + /asfaar list | ✅ |
| Books cover carousel, MORE BOOKS | `home.books` carousel + BANGLA/URDU/ENGLISH buttons | ✅ |
| Search table ID/Date/Title/Size/Download, 30/page, /search/2?q= | Same route/table + inline play + share | ✅ |
| Bayan category /bayanaat/category/{slug}(/{page}) | Same routes, table, pagination | ✅ |
| All Bayan /bayanaat/waiz/… | Same route | ✅ |
| Bayan detail /bayan/{id} player+metadata+download | Same + speed/share/next-prev via global player | ✅ |
| Urdu Bayan audios + clips tabs | `/selected-bayanaat/urdu-bayan` + `/clips/[page]` poster grid | ✅ |
| Clip detail /clip/{id} MP4 player+download | Native video player, poster, size/views, Download MP4, share | ✅ |
| Mp4 Clips /clips/category/mp4-clips | Poster grid (no download on thumbnails) | ✅ |
| Kobita /ashaars search/voice/category/poet | API filter selects + routes (`voice/…`, `poet/…`, `category/…/q/…`), empty state | ✅ |
| Kobita detail /ashaar/{id} (was broken) | Working player + metadata + download | ✅ fixed |
| Books language+series filters, cover→PDF | 6 languages + 7 series from API, titles under covers, Google-viewer Read + Download, title search; 343-book fallback only if API down | ✅ |
| Posters /documents/{bangla,urdu,english} + PDF docs | Language filter, lightbox, download (original place), PDF list | ✅ |
| Malfuj posters | Real `document`/`home.docs` poster grid + lightbox + download | ✅ |
| Banners (many) | `home.banners` hero + strip lightbox; download only Home Banner/Posters | ✅ |
| Privacy /privacy-policy (7 headings) | Same headings, clean equivalent text | ✅ |
| Footer Home/Support/Privacy | Rich footer incl. those links, contact, apps, all nav | ✅ |
| Homepage sections (live data) | One `GET v1/home` fetch feeds all 15 sections + banners + posters + books | ✅ |
| Hero banners (3, with links) | `home.banners` carousel + link chip + banners strip lightbox, no download | ✅ |
| Home Banner (`latestLandscape`) | Image opens file, Download kept (original place) | ✅ |
| Info message + popup | `home.infoMessage` box; `home.popup` modal once (localStorage `popupSeen`) | ✅ |
| Live on-air polling | `GET v1/on-air` via `/api/on-air` proxy every 60s; stream `api.khanqahbd.com/live`; play only ON AIR | ✅ fixed |
| Next Majlis (API) | `GET v1/next-majlis` title/location; correct Dhaka countdown, buggy `secondsLeft` ignored | ✅ fixed |
| Bayan lists/search totals | `bayan?category/waiz/q` 30/page, real total/totalPages, New mark ≤4 days | ✅ |
| Detail share | WhatsApp / Telegram / Facebook / copy link on bayan+kobita detail | ✅ |
| Selected Bayanaat | `/selected-bayanaat/[slug]` audios+clips tabs with counts; `/selected-bayanaat-list` grid | ✅ |
| CDs | `/cds/[[...rest]]` from `GET v1/cd`, empty state (upstream total 0) | ✅ |
| Kobita poet filter | Search + Voice + Category + Poet selects from API filter endpoints; `/ashaars/poet/[slug]` route | ✅ |
| Books 6 languages / 7 series | Filters from `book-category`/`book-series` with counts; real pagination; title search server-side | ✅ |
| Posters pagination | `document?category=&page=` totals; PDF via Google viewer + download | ✅ |
| Subscribe | Home + footer form → `/api/subscribe` proxy → `POST v1/subscribe` | ✅ |
| Ask Hazrat | `/ask-hazrat` all original fields → `/api/ask-hazrat` proxy → `POST v1/ask-hazrat` | ✅ |
| No dark mode / mobile nav / share / speed | Dark+light, bottom nav, share, speed, MediaSession | ✅ added |

## Data notes
- Real API: `https://api.khanqahbd.com/v1/` (override `KHANQAH_API_BASE`), documented
  in README. Server-side ISR (home 600s, lists 1800s), timeouts, never throws.
- Verified totals (2026-12-20): juma-bayan 1584, all bayan (waiz) 5221,
  search "Mongolbar" 343, mp4-clips 69, urdu clips 59, books bangla 18 / urdu 270 /
  english 34 / french 4 / pushto 17 / sindhi 28, posters bangla 23 / urdu 3 /
  english 18, selected-bayanaat-list 0, cds 0.
- Fallbacks only when API unreachable: `src/data/books.json` (343), seed bayan 5302,
  3 verified banner URLs. Never invented titles.
- Banner presentation (2026-12-20 user correction): banners clean/whole, nothing overlaid; download only Home Banner + Posters, below the image. Original logo + name artwork restored.
- Mobile optimisation (2026-12-20): compact header/logo, full-bleed clean hero banner, stacked CTAs, 44px touch targets, 16px inputs (no iOS zoom), player controls visible on mobile above bottom nav, footer clearance for bottom nav, snap rails, tighter section spacing/grids, reduced-motion support.
- Equal-height cards (2026-12-20 user correction): every card grid/rail uses h-full flex columns, fixed image aspect, two-line title reserve and mt-auto footers so mobile cards in a row are the same size. Header logo is flex-none with explicit square size so desktop nav/search can never squeeze it out.
- Banners section removed from home (2026-12-20 user request): no separate "Banners / ব্যানারসমূহ" strip; hero carousel banners and the Home Banner remain.
- Mobile card uniformity round 2: stacked home cards (live/countdown, contact/app/search, subscribe/ask) share fixed mobile min-heights; audio-list rows have a single fixed meta line; book/clip cards always reserve author/meta lines.
- Redesign in hazratferozmemon.org style (2026-12-20 user request, code+visual inspected): ink navy #132232 + antique gold #c39a3f + pale blue-grey #eef1f5, slate utility bar, centred calligraphy masthead (original logo/name artwork), sticky navy nav with green Live pill, clean full-bleed banner carousel, editorial intro card, navy live panel, numbered quick-access tiles, gold-rule eyebrow section headings, numbered 01 audio rows with navy play buttons, navy page heads/footer/bottom nav/player. All functions, clean banners, logo, equal mobile cards preserved.
- Scaling pass (2026-12-20): container widened to 1400px with fluid gutters, fluid root font (15.5px phone / 16px / 17px ≥1800px), masthead/intro/section/page headings re-proportioned.
- Exact hazratferozmemon.org/en layout (2026-12-20): utility bar, calligraphy masthead, sticky navy nav, full-bleed banner carousel with arrows/pill dots, wide navy live panel (next majlis + countdown | green-ring play | schedule), quick-access tiles, navy search band, explore anchor strip, Bayanaat & Majalis numbered-card columns, Latest Clips, Deeni Safar, Kobita & Ashaar two columns, Featured Books on gold shelf line, Zikr & Malfuzat, Posters, app promo, navy Visit panel, Listen/Visit/Read footer. All khanqah functions/banners/logo/equal cards preserved.
- Mobile overflow fix (2026-12-20 user screenshots): html/body overflow-x clip + max-width 100vw, grid children min-width 0, utility-bar truncate min-w-0, masthead/footer overflow hidden, hero/books negative margins removed.
