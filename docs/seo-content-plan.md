# Grace Zen House: SEO Content Plan

Source: `salient-beauty-keyword-bank.xlsx` (Keyword Bank, Page Map, Keyword Assignment, Site Tree), checked against the current build of this repo.
Decision: **keep the current URL structure** (`/services/facial-treatments/…`, `/services/waxing-services/…`) and map every keyword-bank page onto it. The workbook's flat URLs (`/facials/`, `/brazilian-wax/`) are not used.

How to use this plan:
1. Clear the blockers in §1 first. Several of them change what pages say.
2. Build pages in the phase order in §3. Each page spec in §4 is ready for a writer and a developer.
3. Run the technical work (§5) alongside phase 1, and the off-page work (§6) from day one, because Google Business Profile drives most of the "near me" traffic.
4. Track results with §7.

---

## 1. Facts confirmed and open items

Confirmed on 2026-12-10 from the old Salient Beauty Square account (the booking page the site already links to, merchant `MLBDS5M1RT47B`), the old site `salient-beauty.square.site`, and public property records. The client confirmed that **Salient Beauty → Grace Zen House is a rebrand: same person, address and services.**

### 1.1 Answered

| # | Question | Answer | Source | Action |
|---|---|---|---|---|
| B1 | Address | **7365 Carnelian St, Suite 222A, Rancho Cucamonga, CA 91730**, in the **Exchange Professional Center**, an office building at Carnelian St & Base Line Rd. Coordinates **34.1206, -117.6160**. | Square location; LoopNet listing; OpenStreetMap | **Done:** the building name and map coordinates are fixed in `src/data.mjs`, `build.mjs` and PRODUCT.md (they said "Haven Village Shopping Center", with a pin on Konocti St about 2.3 km away). Client-confirmed NAP: Salient Beauty → Grace Zen House, 7365 Carnelian St, Suite 222A, Rancho Cucamonga, CA 91730, (626) 806-5016. |
| B2 | Business name | **Grace Zen House** (rebrand of Salient Beauty). | Client | Rename everywhere *before* citation work: Square business and location name (still "Salient Beauty"), Square booking URL slug (`…/salient-beauty-rancho-cucamonga-ca`), Square's Instagram link (still `@salientbeauty.ie`, should be `@ggbeauty.ie`), GBP, Yelp, Facebook. See §6.3. |
| B3 | Owner | **Graciela "Grace" Garcia-Mckinley**, a **licensed esthetician** and **certified Usui Reiki Master**. | Square staff profile | **Done:** the site uses **"Grace"** only (client's choice, 2026-12-10). Use the same in Person schema. |
| B4 | Hydrafacial | **Not a branded HydraFacial®.** Square sells it as "**HYDROFACIAL**" using a "Hydro facial system". | Square service list | Rename the site's "Hydrafacial" to **"Hydrofacial"** (or "Hydrating Facial") in the title, H1, menu and schema. Don't target the trademarked "hydrafacial" keywords in copy. See §4.5. |
| B5 | Men | Facials: the Custom Facial is "Perfect for men and woman"; a men's skincare bundle (Hale & Hush) is sold. Waxing: **"Not offering Male Brazilian at this time."** | Square service descriptions; old shop | **Drop** the male Brazilian / manzilian keywords. The men's waxing page targets back, chest and brow waxing for men instead (§4.10). |
| B6 | Durations | Facials book as **90 min** (most) or **120 min** (Beyond Botox, Firming Peptide, Oxygen RX). Reiki 90 min; Distance Reiki 30 min. | Square service times | Add `duration` to each facial. **Don't publish waxing durations**: Square uses 45–90-minute booking blocks for waxing (e.g. 90 min for an upper lip), which aren't real treatment times. |
| B7a | Booking rules | Bookings are **requests Grace confirms** (not instant), must be made **at least 24 hours ahead**, up to **90 days** out. No deposit and no no-show fee is set. Afterpay, Apple Pay and Google Pay are accepted. **Gift cards** are sold through Square. | Square booking settings | FAQ answers (§4.12). Add a gift-card link to the site (footer, Pricing, FAQ); it's missing today. |
| B7b | Availability | Square has **evening hours only**: about 5–9 pm on two days, 6–9 pm on one day, and 6:30–8:30 pm on four days. | Square location hours | Confirm the exact days with Grace, then put these hours on GBP (§6.1) instead of leaving hours blank. |
| — | Waxing prices | Client-confirmed list matches Square. Chest **from $90**, full back **from $90**, stomach **from $30**; Full Body Wax ($300) = Brazilian, butt, underarms, half legs, back, full arms, belly; Hydrojelly add-on $15 small areas / $20 larger areas. | Client; Square | **Done** in `src/data.mjs`. |
| — | Products | Circadia and Hale & Hush, confirmed. The old site sold retail products and bundles. | Old site sitemap | Optional: mention take-home products on the Facials hub; the brands' pro locators are link opportunities (§6.4). |

### 1.2 Still open: ask Grace

| # | Question | Why it matters |
|---|---|---|
| O1 | *(Optional)* License number, years in practice, other certifications (Circadia training?). | Adds E-E-A-T on About. The site already states "Licensed Esthetician, California" and "Certified Usui Reiki Master"; nothing is shown as a placeholder. |
| O2 | **Cancellation policy** (none is set in Square) and first-visit notes: parking at the Exchange Professional Center, which floor Suite 222A is on, what to wear for Reiki. | FAQ page and the "Your visit" block. |
| O3 | **Exact days for the evening hours** (B7b). | GBP hours. |
| O6 | **Photos** of the studio, treatment room and Grace. Photos from @ggbeauty.ie are allowed. | Images on every page and on GBP. |
| O7 | Is the GBP already renamed to Grace Zen House, and under which Google account? | Needed for §6.1. |

**Not offered, so do not build** (none of these are in Square's 43 services): Lash Lift & Tint, Brow Lamination & Tint, Sugaring, Chemical Peels, Male Brazilian, a separate Spa page. If any are added later, the workbook keywords are ready for them (§8).

---

## 2. Final site map with keyword assignment

Volumes are monthly searches from the workbook. "Local" = Rancho Cucamonga + Fontana or the Planner location; "US" = US-wide (not local demand, only a guide).

| Page | URL | Status | Primary keyword | Supporting keywords | Cluster vol. |
|---|---|---|---|---|---|
| Home | `/` | Rewrite | beauty salon in rancho cucamonga (210, US) | beauty salon in rancho cucamonga ca; esthetician near me; **spas rancho cucamonga (390)**; **day spa rancho cucamonga (140)** | 980 |
| Services index | `/services/` | Light edit | (none: navigational) | | |
| Facials hub | `/services/facial-treatments/` | Rewrite | facials near me (470) | facial; facials rancho cucamonga; facial spa near me; facial spa; best facial near me; **men's facials section** (see §4.3) | 870 |
| Dermaplaning Facial | `/services/facial-treatments/dermaplaning-facial/` | Expand | dermaplaning (80) | dermaplaning facial; FAQ: is dermaplaning the same as shaving (590 US) + 5 variants | 1,330 |
| Microdermabrasion | `/services/facial-treatments/microdermabrasion/` | Expand | microdermabrasion facial (90) | microdermabrasion | 160 |
| Hydrofacial (renamed) | `/services/facial-treatments/hydrafacial/` (keep URL) | Rename + expand | hydrofacial / hydrating facial (volume to check) | ("hydrafacial" brand terms: not targeted, B4) | — |
| SWiCH Treatment | `/services/facial-treatments/swich-treatment/` | Expand | chemical peel alternative | chemical peel (80): mention only, honestly | 80 |
| 9 other facials | `/services/facial-treatments/<slug>/` | Expand (phase 3) | long-tail, research needed (§8) | | |
| Waxing hub | `/services/waxing-services/` | Rewrite | waxing near me (200) | salon wax near me; waxing rancho cucamonga; wax salon near me; wax upland; underarm waxing | 350 |
| Brazilian & Bikini Wax | `/services/waxing-services/brazilian-wax/` | Expand | brazilian wax (480) | brazilian wax near me; bikini wax; bikini wax near me; brazilian wax salon near me; brazilian wax rancho cucamonga; brazilian bikini wax; brazilian wax salon | 950 |
| **Eyebrow Waxing** | `/services/waxing-services/eyebrow-waxing/` | **New** | eyebrow waxing near me (260) | eyebrow waxing close to me; eyebrow wax; eyebrow waxing | 570 |
| ~~Men's Waxing~~ | (no page) | **Dropped (B5)** | Male Brazilian isn't offered, so only *eyebrow shaping men* (20) is left: a section on the Waxing hub, not a page | | 20 |
| Full Body Wax | `/services/waxing-services/full-body-wax/` | Keep | full body wax (research) | | |
| Reiki hub | `/services/reiki/` | Expand after research | reiki rancho cucamonga (research needed) | | |
| Reiki / Distance Reiki | `/services/reiki-services/reiki/`, `/distance-reiki/` | Expand after research | reiki near me / distance reiki (research needed) | | |
| About | `/about/` | Rewrite (B3 answered; O1 open) | (brand + E-E-A-T) | esthetician rancho cucamonga | |
| Pricing | `/pricing/` | Keep | (navigational) | facial prices, waxing prices | |
| Contact | `/contact/` | Fix address + map (B1) | (NAP + directions) | | |
| **FAQ** | `/faq/` | **New** | (general questions) | | |
| **Privacy Policy** | `/privacy-policy/` | **New** | (none, footer only) | | |
| Blog | `/blog/` | Later (phase 4) | | | |

**One page per keyword cluster.** No two pages target the same primary keyword. Close variants listed in the workbook (e.g. "brow waxing near me") are covered automatically by the page's main keyword and must not get their own pages.

**No city pages.** Upland, Fontana, Alta Loma, Etiwanda and Ontario go in a short "Areas we serve" line (Home, hubs, Contact). Thin city-swap pages would be a doorway-page risk.

---

## 3. Build order

| Phase | Pages | Why first |
|---|---|---|
| **1: Fix existing money pages** | Brazilian Wax (950), Facials hub (870), Home (980), Waxing hub (350), Dermaplaning (1,330) | Highest volume; pages already exist and are indexed, so improvements show fastest. |
| **2: New pages** | Eyebrow Waxing (570), FAQ, Privacy Policy, Microdermabrasion expansion (160) | Eyebrow waxing is the third-largest cluster with no page today. |
| **3: Remaining pages** | Hydrofacial rename (B4), About (O1), Reiki (after keyword research), 9 other facial pages, SWiCH | Most facts are now confirmed; About still needs the license number. |
| **4: Blog** | Posts reusing the old blog slugs (§4.12) | Supporting content and internal links once the core pages are strong. |

---

## 4. Page specs

Rules for every page:
- **Title** ≤ 60 characters, primary keyword first, city included. Google shows the site name ("Grace Zen House") separately, so the brand suffix is optional where space is short.
- **Meta description** 140–155 characters: what, where, price or proof, call to action. Not a ranking factor, but it drives click-through.
- **One H1**, containing the primary keyword in natural wording. The current poetic lines ("Skin care that begins with stillness.") become a kicker or subheading above or below it, so the voice stays.
- **Primary keyword** appears in the H1, the first 100 words, at least one H2, and one image's alt text. Supporting keywords appear once each where they read naturally. **Never write "near me" in copy**: Google matches "near me" searches using the searcher's location, the GBP and the page's city signals, and stuffed "near me" phrases read as spam.
- **No unsupported claims**: no "best", no medical outcomes. Cosmetic, modest wording (PRODUCT.md). Win "best facial near me" with reviews, not copy.
- **Every service page** keeps its Book button above the fold and repeats it at the end (Product Principle 1).
- **Word counts** are body copy only, excluding nav and footer. Today pages carry roughly 250–600 words *including* nav and footer, which is thin against competitors.

### 4.1 Home: `/`

- **Title:** Beauty Salon in Rancho Cucamonga | Facials, Waxing, Reiki
- **Meta description:** Private beauty studio in Rancho Cucamonga for custom facials, gentle waxing and Reiki. One esthetician every visit. Rated 5.0 on Google. Book online.
- **H1:** A beauty studio in Rancho Cucamonga for facials, waxing & Reiki (kicker above: "Skin care that begins with stillness.")
- **Target length:** 700–900 words.
- **Outline:**
  1. Hero: H1, one-line promise, Book button, "5.0 ★ · 24 Google reviews", "By appointment · Exchange Professional Center, Suite 222A".
  2. H2 "Facials, waxing and Reiki: no hair services": three cards linking to the three hubs. This line answers the "beauty salon = hair?" ambiguity from the workbook, so searchers looking for hair bounce less.
  3. H2 "A quiet day-spa experience, one-on-one": covers *spas rancho cucamonga* / *day spa rancho cucamonga* honestly: a private studio with a spa-like room, not a large day spa. (Replaces the `/spa/` page the workbook had on hold.)
  4. H2 "Meet your esthetician": two sentences + photo + link to About (supports *esthetician near me*).
  5. H2 "Where most clients begin": Custom Facial, Brazilian Wax, Eyebrow Waxing (links).
  6. H2 "What clients say": the 5 real Google reviews + link to all reviews.
  7. H2 "Visit the studio": address, map, "Areas we serve: Rancho Cucamonga, Upland, Alta Loma, Etiwanda, Fontana, Ontario".
- **Schema:** `["BeautySalon","DaySpa"]` LocalBusiness (expand the current `DaySpa` node, see §5.3), `WebSite` (site name).
- **Internal links out:** all three hubs, Brazilian, Eyebrow, Custom Facial, About, Contact, Pricing.

### 4.2 Facials hub: `/services/facial-treatments/`

- **Title:** Facials in Rancho Cucamonga | 14 Treatments from $110
- **Meta description:** Custom facials in Rancho Cucamonga, each tailored after a skin analysis: hydrofacial, dermaplaning, peptide and LED facials from $110. Book online.
- **H1:** Facials in Rancho Cucamonga (kicker: "Facials for radiant, rested skin.")
- **Target length:** 1,000–1,300 words (menu included).
- **Outline:**
  1. Intro (first 100 words: "facials", "Rancho Cucamonga", "esthetician", "facial spa" once).
  2. H2 "Not sure which facial? Start with a Custom Facial".
  3. H2 "Choose by skin goal": existing groups (Glow & hydration / Firming & anti-aging / Clear & calm), each facial with price, duration (90 or 120 min, B6), one line, link.
  4. H2 "What happens during a facial": a 5-step what-to-expect section (cleanse → analysis → treatment → mask → SPF).
  5. H2 "Facials for men": who it suits, beard-area note, link to Custom Facial (targets *men's facial*, *can you get a facial with a beard*). No separate men's page: Square has no beard-specific facial (B5).
  6. H2 "How often should you get a facial?": the four-week rhythm (snippet-style 40–60 word answer).
  7. H2 "Why clients choose Grace Zen House": professional lines (Circadia, Hale & Hush), one practitioner, reviews (answers *best facial near me* with proof, not a claim).
  8. H2 "Facial FAQs": 4–6 questions (first facial, prep, makeup after, sensitive skin, pregnancy-safe options *only if owner confirms*).
- **Schema:** `Service` (serviceType "Facial") + `OfferCatalog` of the 14 facials, `BreadcrumbList`.
- **Internal links:** every facial page, Pricing, Contact; links *in* from Home, Services, every facial page (breadcrumb + "back to facials").

### 4.3 Dermaplaning Facial: `/services/facial-treatments/dermaplaning-facial/`

- **Title:** Dermaplaning Facial in Rancho Cucamonga | Grace Zen House
- **Meta description:** Dermaplaning facial in Rancho Cucamonga: removes peach fuzz and dead skin for smoother, brighter skin. Includes extractions and enzyme. $130. Book online.
- **H1:** Dermaplaning Facial in Rancho Cucamonga
- **Target length:** 900–1,100 words.
- **Outline:**
  1. Intro: what dermaplaning is in one sentence, price, duration, Book.
  2. H2 "What's included": existing list.
  3. H2 "Benefits" / "Who it's for": existing.
  4. **H2 "Is dermaplaning the same as shaving?"**: the largest keyword group on this page (≈1,250 US searches across 6 variants). Open with a direct 40–60 word answer (featured-snippet format), then a short comparison table: tool, who performs it, layer removed (vellus hair + dead skin vs hair only), products after, whether hair grows back thicker (it doesn't). One section covers all six variants; no separate pages.
  5. H2 "Dermaplaning vs microdermabrasion": 3–4 sentences + link (the old site had a blog post with this title; see §4.12).
  6. H2 "Before your visit" / "Aftercare": existing.
  7. H2 "Dermaplaning FAQs": Does hair grow back thicker? How often? Can I wear makeup after? Is it OK for acne-prone skin?
- **Schema:** `Service` with `offers` (price 130, USD), `provider` → LocalBusiness, `areaServed`; `BreadcrumbList`; `FAQPage` for the FAQ block (§5.3 note on rich results).
- **Internal links:** Microdermabrasion, Hydrofacial, Facials hub.

### 4.4 Microdermabrasion: `/services/facial-treatments/microdermabrasion/`

- **Title:** Microdermabrasion Facial in Rancho Cucamonga, CA
- **Meta description:** Diamond-tip microdermabrasion facial with Circadia products in Rancho Cucamonga. Smoother texture and a more even tone. $150. Book online today.
- **H1:** Microdermabrasion Facial in Rancho Cucamonga
- **Target length:** 800–1,000 words.
- **Outline:** intro → what's included → **H2 "What to expect, step by step"** (the workbook notes that ranking results are health articles, so a clear, factual what-to-expect section matches that intent) → who it's for / not for (existing rosacea note) → H2 "How many sessions?" (4–6 series, existing) → before/after care → FAQs (does it hurt, downtime, microdermabrasion vs dermaplaning).
- **Schema:** `Service` + `offers` (150), `BreadcrumbList`, `FAQPage`.

### 4.5 Hydrofacial (rename): `/services/facial-treatments/hydrafacial/`

Square sells this as "HYDROFACIAL" using a "Hydro facial system", not a branded HydraFacial® machine (B4). "HydraFacial" is a registered trademark, so the page must not present the treatment as one.

- **Rename** "Hydrafacial" → **"Hydrofacial"** in `src/data.mjs` (name, menu groups, related links), title, H1, schema and alt text. Keep the existing URL; it's already indexed, and a slug isn't a trademark claim. If you'd rather drop "hydrafacial" from the URL, move it to `/hydrofacial/` with a 301.
- **Title:** Hydrofacial in Rancho Cucamonga | $150 | Grace Zen House
- **H1:** Hydrofacial in Rancho Cucamonga
- **Target length:** 800–1,000 words. Sections: what a hydrofacial is (cleanse, exfoliate, extract, hydrate in one 90-minute session), what's included (double cleanse, skin analysis, hydro system, enzyme, …), who it's for, H2 "Hydrofacial vs Oxygen RX" (old blog slug, §4.12), aftercare, FAQs.
- **Keywords:** "hydrofacial" and "hydrating facial" (check volumes in DataForSEO). Don't target "hydrafacial" / "hydrafacial near me" in copy, titles or ads. One honest FAQ is fine: "Is this a HydraFacial®? No. It's a hydrofacial using a professional hydro-dermabrasion system with Circadia products…"
- **Schema:** `Service` + `offers` (150).

### 4.6 SWiCH Treatment: `/services/facial-treatments/swich-treatment/`

- **Title:** SWiCH Treatment: Chemical Peel Alternative | Grace Zen House
- **H1:** SWiCH Treatment: a gentle alternative to a chemical peel
- Add H2 "SWiCH vs a traditional chemical peel" (downtime, sensitivity, the 3-session series). This captures *chemical peel* interest honestly without claiming she offers peels. 700–900 words.

### 4.7 Waxing hub: `/services/waxing-services/`

- **Title:** Waxing in Rancho Cucamonga | Brows, Brazilian & Body
- **Meta description:** Gentle waxing for all genders in Rancho Cucamonga, from brows ($20) and underarms to Brazilian ($60) and full body. See the full menu and book online.
- **H1:** Waxing in Rancho Cucamonga (kicker: "Smooth, radiant skin, head to toe.")
- **Target length:** 900–1,200 words (menu included).
- **Outline:**
  1. Intro: "waxing", "wax salon", "Rancho Cucamonga" in the first 100 words.
  2. H2 "Most-booked waxing": cards → Brazilian & Bikini, Eyebrow, Full Body.
  3. H2 "Waxing menu & prices": existing Face / Body / Intimate groups.
  4. H2 "Underarm waxing": 80–120 words (price $25, how long it lasts, vs shaving). The workbook makes this a section, not a page.
  5. H2 "Before your wax" / "After your wax": existing.
  6. H2 "Waxing for men": back (from $35, full back from $90), chest (from $90), brow shaping (*eyebrow shaping men*), and a plain line that male Brazilian isn't offered. No separate men's page (B5).
  7. H2 "Waxing FAQs": how long hair should be, how long results last, does it hurt, waxing during your period, how often.
  8. "Areas we serve" line including **Upland** (*wax upland*).
- **Schema:** `Service` (serviceType "Waxing") + `OfferCatalog`, `BreadcrumbList`, `FAQPage`.

### 4.8 Brazilian & Bikini Wax: `/services/waxing-services/brazilian-wax/`

- **Title:** Brazilian & Bikini Wax in Rancho Cucamonga | From $25
- **Meta description:** Discreet Brazilian and bikini waxing in Rancho Cucamonga: gentle wax, a private room, smooth for 4–6 weeks. Bikini line $25, Brazilian $60. Book online.
- **H1:** Brazilian & Bikini Wax in Rancho Cucamonga
- **Target length:** 1,000–1,200 words. This is the second-largest cluster (950).
- **Outline:**
  1. Intro: price, privacy, Book.
  2. **H2 "Brazilian vs bikini wax: which do you need?"**: a 3-row table: Bikini line ($25), Bikini ($50), Brazilian ($60), what each removes. This covers *bikini wax*, *brazilian bikini wax* and lets the bikini menu items book from this page.
  3. H2 "What to expect at your first Brazilian": existing steps + privacy, disposable garments, time taken.
  4. H2 "How to prepare": hair length ¼ inch, exfoliate, avoid caffeine (existing).
  5. H2 "Aftercare and avoiding ingrown hairs": existing + the hydrojelly mask add-on.
  6. H2 "How long does a Brazilian wax last?": snippet-style answer.
  7. H2 "Brazilian wax FAQs": does it hurt, first time, on your period, how often, can I wax while pregnant (only with owner-approved wording).
- **Schema:** `Service` + `offers` (3 offers), `BreadcrumbList`, `FAQPage`.
- **Internal links:** Waxing hub, Eyebrow Waxing, Full Body Wax, old-blog slug *brazilian-wax-aftercare* (§4.12).

### 4.9 Eyebrow Waxing (new): `/services/waxing-services/eyebrow-waxing/`

- **Title:** Eyebrow Waxing in Rancho Cucamonga | $20 | Grace Zen House
- **Meta description:** Precise eyebrow waxing and shaping in Rancho Cucamonga, matched to your face shape and natural brow growth. Just $20 at a private studio. Book online.
- **H1:** Eyebrow Waxing in Rancho Cucamonga
- **Target length:** 700–900 words.
- **Outline:** intro (price $20, Book: Square item `Brow`) → H2 "How we shape your brows" (consultation, mapping, wax, tweeze to finish) → H2 "Growing out your brows first?" → H2 "How often to wax your eyebrows" (snippet answer) → H2 "Aftercare" → H2 "Pair it with": upper lip, full face, a facial → FAQs (does it hurt, will it lift skin, retinol warning, men's brows: yes, brow shaping is for all genders).
- **Build tasks:** add `href: '/services/waxing-services/eyebrow-waxing/'` to the `Brow` item in `src/data.mjs`; add a page template like Brazilian; add to sitemap, waxing hub cards and nav.
- **Do not** add a brow-tint section unless she tints (workbook).
- **Schema:** `Service` + `offers` (20), `BreadcrumbList`, `FAQPage`.

### 4.10 Men's Waxing: no separate page

Square says "*Not offering Male Brazilian at this time*" (B5), which removes the male Brazilian / manzilian cluster (150 of its 170 searches). What's left (*eyebrow shaping men*, 20) doesn't justify a page. Men are covered by:
- the "Waxing for men" section on the Waxing hub (§4.7),
- a men's-brows FAQ on Eyebrow Waxing (§4.9),
- the "Facials for men" section on the Facials hub (§4.2).

Revisit if male Brazilian is added to the menu (§8).

### 4.11 Reiki: `/services/reiki/` + 2 service pages

- The workbook has no Reiki keyword data. **Run keyword discovery first** (DataForSEO is connected): reiki rancho cucamonga, reiki near me, reiki healing, distance reiki, reiki session cost, what is reiki, reiki for anxiety (wording must stay non-medical).
- Distance Reiki can rank beyond the local area. It is the one page that can target non-local searches.
- Keep claims modest and non-medical ("helps you relax", not "treats anxiety"). Add a one-line note: "Reiki complements, and does not replace, medical care."

### 4.12 Supporting pages

| Page | What to do |
|---|---|
| **About** `/about/` | Title: "About Grace: Esthetician & Reiki Master in Rancho Cucamonga". **Grace**, licensed esthetician and certified Usui Reiki Master; optional license number (O1, with a link to the California Board of Barbering & Cosmetology license lookup), training, Circadia/Hale & Hush certifications, years, photo, studio story. `Person` schema linked to the LocalBusiness (`founder`, `employee`). The strongest E-E-A-T page on the site. |
| **Contact** `/contact/` | NAP exactly as on GBP: 7365 Carnelian St, Suite 222A, Exchange Professional Center (corner of Carnelian & Base Line), corrected map pin (B1); parking and floor (O2); evening availability (B7b), phone, email, Book. "Areas we serve" line. |
| **FAQ** `/faq/` (new) | General questions only (booking is a request Grace confirms; book 24 h+ ahead, up to 90 days; Afterpay/Apple Pay/Google Pay; gift cards; cancellations (O2); first visit; all genders; parking; "Salient Beauty is now Grace Zen House"). Service-specific questions stay on their service pages, so there's no duplicate content. 15–25 Q&As, 40–80 words each. `FAQPage` schema. |
| **Privacy Policy** `/privacy-policy/` (new) | Square booking, analytics provider, contact by email/phone. Footer link only; `noindex` is optional. |
| **Pricing** `/pricing/` | Keep. Add facial durations (B6), the missing chest/back/stomach prices, and a gift-card link. Add links from each row to its service page. |
| **Blog** (phase 4) | The old site's blog URLs are 301-redirected today. When posts are written, **reuse those exact slugs** and delete the matching redirect: `/blog/dermaplaning-vs-microdermabrasion`, `/blog/brazilian-wax-aftercare`, `/blog/hydrafacial-vs-oxygen-rx`, `/blog/facials-for-sensitive-skin`, `/blog/back-facial-benefits`, `/blog/led-light-therapy-anti-aging`, `/blog/mens-waxing-skincare`, `/blog/anti-aging-facials-rancho-cucamonga`, `/blog/reiki-anti-aging`. Any links those URLs earned come back to real content. Also: one post "Dermaplaning vs shaving" only if the dermaplaning FAQ section can't hold it. |

### 4.13 Image rules (all pages)

- File names describe the shot: `brazilian-wax-treatment-room-rancho-cucamonga.webp`, not `IMG_2041.jpg`.
- Alt text describes the image plainly; include the service name where it's true ("Grace shaping a client's eyebrows with warm wax"). No keyword lists.
- WebP/AVIF, explicit `width`/`height`, `loading="lazy"` below the fold, `fetchpriority="high"` on the hero image.
- Same photos uploaded to GBP (with the same descriptive names).

---

## 5. Technical SEO

### 5.1 Already in place (keep)

Static HTML (fast, fully crawlable) · unique title/description per page · canonical tags · Open Graph/Twitter tags · `BreadcrumbList`, `DaySpa`, `Service`, `OfferCatalog` schema · `robots.txt` + `sitemap.xml` · self-hosted, subset fonts with cache-busting · 301s from the old site's URLs (`_redirects` + `nginx.conf`) · security and caching headers.

### 5.2 To do

| # | Task | Detail |
|---|---|---|
| T1 | **Search Console** | Set `site.googleSiteVerification` in `src/data.mjs`, deploy, verify, submit `/sitemap.xml`. Use URL Inspection → Request indexing for each page in phase 1 after it ships. |
| T2 | **Bing Webmaster Tools** | Import from Search Console. Bing powers Copilot and some AI answers. |
| T3 | **IndexNow** | Ping on deploy (or enable Cloudflare Crawler Hints) so Bing/Yandex pick up changes within hours. |
| T4 | **Sitemap** | Add new pages (Eyebrow Waxing, FAQ, Privacy). Add accurate `<lastmod>` per page, taken from the content's change date, not the build time. |
| T5 | **Analytics** | Set `site.analytics.plausibleDomain` (booking clicks already fire a `Book` event per service). If ads run, GA4 is needed for AdLoop/Google Ads; decide on one primary analytics tool. |
| T6 | **UTM on GBP link** | Set the GBP website link to `https://gracezenhouse.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp`, so map-pack traffic is separate from web-search traffic in analytics. |
| T7 | **Trailing slash** | Confirm `/services/waxing-services/brazilian-wax` 301s to the slash version in production (Cloudflare and nginx), and that canonicals always use the slash. |
| T8 | **404 page** | Returns status 404 (not 200) and has `noindex`. |
| T9 | **Core Web Vitals** | Re-test after real photos land: LCP < 2.5 s on mobile, CLS < 0.1, INP < 200 ms. Images are the only real risk on this site. |
| T10 | **Internal links** | Each service page links to its hub, 2–3 related services and Pricing; each hub links to all children; Home links to the hubs and top 3 services. No orphan pages (Eyebrow Waxing must be linked from the waxing hub and the menu rows). |
| T11 | **Nav** | Add Eyebrow Waxing under Waxing in the header/footer menu. |

### 5.3 Structured data (JSON-LD)

| Where | Type | Notes |
|---|---|---|
| Every page | `LocalBusiness` as `["BeautySalon","DaySpa"]` | One canonical node with `@id: https://gracezenhouse.com/#business`; NAP, `geo`, `telephone`, `url`, `image`, `priceRange: "$10–$300"`, `areaServed` (city list), `sameAs` (GBP, Instagram, Yelp…), `hasMap`. "By appointment only": omit `openingHoursSpecification` rather than inventing hours. |
| Home | `WebSite` | `name: "Grace Zen House"`, `url`. Helps Google show the right site name. |
| Service pages | `Service` | `serviceType`, `provider: {"@id": "#business"}`, `areaServed`, `offers` (price, `priceCurrency: "USD"`, booking `url`). |
| Pages with a FAQ block | `FAQPage` | Google now shows FAQ rich results only for government/health sites, so expect **no visual stars**. Still worth it: it makes Q&A explicit for Google, Bing and AI answers. Mark up only Q&As visible on the page. |
| About | `Person` | name, `jobTitle`, `hasCredential` (license), `worksFor: {"@id": "#business"}`, image. |
| All | `BreadcrumbList` | Already present. |
| **Do not add** | `AggregateRating` / `Review` on the business | Google ignores self-hosted review markup for a LocalBusiness on its own site (self-serving reviews), and it can draw a manual action if it looks manipulative. Show reviews as plain content; let GBP carry the stars. |

Validate every template with the Rich Results Test and the Schema.org validator before deploy.

---

## 6. Off-page and local SEO

Most of the money keywords contain "near me" or a city name. They are decided mainly in the **Google map pack**, where the GBP outranks the website. Allocate effort accordingly.

### 6.1 Google Business Profile (highest impact)

| Item | Action |
|---|---|
| Name | Exactly the real business name (B2). No keywords added to the name (a suspension risk). |
| Categories | Primary: **Facial spa**. Secondary: **Waxing hair removal service**, **Skin care clinic**, **Beauty salon** (for the *beauty salon in rancho cucamonga* keyword), **Reiki therapist**, **Day spa** (only if the owner agrees it fits). |
| Address | 7365 Carnelian St, Suite 222A, Rancho Cucamonga, CA 91730 (B1). Check the map pin sits on the Exchange Professional Center. |
| Hours | "By appointment only": GBP has no such option. Either set the hours she is normally available (better for "open now" searches) or leave hours empty and state "by appointment" in the description. Recommendation: set real availability hours. |
| Services | Add every service with its price and a 1–2 line description, matching the site's names. |
| Booking | Connect Square via "Reserve with Google" (Square supports it), so the profile gets a Book button. |
| Website links | Homepage with UTM (T6). Optionally link the "appointment URL" to the Square page. |
| Photos | 15+ real photos at launch (exterior with signage, building entrance, hallway to the suite, treatment room, products, Grace), then 2–4 a month. |
| Posts | 2 a month: a seasonal facial, a waxing tip, a gift-card offer. Each links to the matching service page. |
| Description | 750 characters: who, what, where, one practitioner, all genders. No URLs or prices. |

### 6.2 Reviews

- 5.0 across 24 reviews is strong; the gap is volume and recency compared with competitors (New Image Med Spa, Nirvana Skin Co., Beauty Lounge by Dede).
- Ask every client after each visit: a short text with the direct review link (GBP → "Ask for reviews"). Target: 4–6 new reviews a month.
- Never offer incentives and never script keywords (Google policy; FTC rule on fake reviews). Clients naturally mention the service ("my Brazilian", "brow wax"), and that alone helps relevance.
- Reply to every review within a few days, mentioning the service naturally ("So glad you loved your dermaplaning facial").

### 6.3 Citations (NAP consistency)

Create or claim these, with the name, address and phone identical to GBP: Apple Business Connect (Apple Maps), Bing Places, Yelp, Facebook page, Nextdoor business, Square's own booking profile, Yellow Pages, Foursquare, BBB (optional), and the **Exchange Professional Center** tenant directory, if it has one.
**Rebrand step:** search for every "Salient Beauty" listing (Square, `salient-beauty.square.site`, Yelp, Facebook, Instagram @salientbeauty.ie, GBP) and **rename it to Grace Zen House**. Keep each listing's history and reviews; don't create new duplicates. Unpublish `salient-beauty.square.site`, or point it at gracezenhouse.com, so two sites don't compete. Mention "formerly Salient Beauty" once on About and in the GBP description for 6–12 months, so returning clients and Google connect the two names.

### 6.4 Links (local and relevant beat volume)

| Source | How |
|---|---|
| **Circadia "Find a Professional"** and **Hale & Hush** locator | Ask the brands to list the studio with a link: a relevant, authoritative link. |
| Reiki practitioner directories | e.g. the International Center for Reiki Training practitioner listing, and the Reiki Membership Association, if she is eligible. |
| Rancho Cucamonga Chamber of Commerce | Membership listing. |
| Local press and blogs | Inland Valley Daily Bulletin, local "best of" lists, IE lifestyle blogs. Offer an expert quote (e.g. on skincare in the Inland Empire's dry heat). |
| Local partnerships | Bridal shops, photographers, yoga studios, gyms: cross-referral pages, gift cards for events. |
| Instagram @ggbeauty.ie | Link in bio → site (with UTM). Keep the business name consistent. |

Avoid: paid link packages, PBNs, bulk directory submissions, link exchanges at scale.

### 6.5 AI search visibility

AI Overviews, ChatGPT and Perplexity favor pages with clear, direct answers and consistent facts across the web. The FAQ blocks, snippet-style answers (§4.3, §4.8, §4.9), complete schema and consistent citations cover most of this. Optional: an `llms.txt` (low priority; Google ignores it).

---

## 7. Measurement

| Metric | Tool | Check |
|---|---|---|
| Impressions, clicks and average position per page and per primary keyword | Search Console | Weekly in the first 8 weeks, then monthly |
| Map-pack rank for "near me" terms across a grid around the studio | DataForSEO / geo-grid tracker | Monthly (see `seo-maps`) |
| GBP calls, direction requests, website clicks, bookings | GBP Performance | Monthly |
| Booking clicks by service and by source | Plausible `Book` event (+ UTM) | Monthly |
| New reviews per month | GBP | Monthly, target 4–6 |
| Core Web Vitals | Search Console CWV report / PageSpeed | After each photo or design change |

**Baseline first:** record current GSC numbers and map-pack positions *before* phase 1 ships, so the improvement can be measured.

Realistic timeline: on-page changes to existing pages typically show movement in 2–6 weeks; new pages in 1–3 months; map-pack gains follow review velocity and GBP completeness over 2–4 months.

---

## 8. Parked keywords: ready if services are added

| Service | Keywords (volume) | Would live at |
|---|---|---|
| Lash lift & tint | lash lift (90), lash lift near me (80), lash lift and tint (30), lash lift rancho cucamonga (30) | `/services/lash-lift/` |
| Brow lamination & tint | brow lamination (80), eyebrow tint (70), brow lamination near me (50), eyebrow tinting near me (40), brow lamination rancho cucamonga (30) | `/services/brow-lamination/`. If tint only, add a section to Eyebrow Waxing. |
| Sugaring | sugaring waxing near me (40) | `/services/waxing-services/sugaring/` |
| Chemical peel | chemical peel (80) | Only if offered within the esthetician license; until then SWiCH covers it (§4.6). |
| Men's beard facial | men beard facial (90) + 4 variants, face and beard (480, likely beard-product intent) | `/services/facial-treatments/mens-facial/` if a beard facial is ever added |
| Male Brazilian | male brazilian wax (70), manzilian wax (30) + near-me variants | Square says "Not offering Male Brazilian at this time"; revisit if that changes |

Still needed: keyword research for **Reiki** (3 pages) and the **9 facial pages with no keywords** (e.g. LED facial, oxygen facial, back facial, peptide facial, sensitive skin facial, acne facial Rancho Cucamonga).
