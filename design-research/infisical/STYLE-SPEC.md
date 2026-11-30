# Infisical.com — Design System Study

Source: https://infisical.com/ (analyzed 2026-11-15)
Method: live DOM/CSS extraction at 1440×900 + section screenshots + computed-style audit.
Evidence files in this folder: `hero-1440.png`, `section-00…11.png`, `mobile-390.png`, `metrics.json`, `components.json`, `page.html`.

> This is a **style study for inspiration**, not a license to reuse Infisical's brand assets. See §12 before shipping.

---

## 1. What the design is

A **technical-brutalist / Swiss data-tool** aesthetic aimed at developers: white canvas, black type, one electric lime accent, and "engineering artifacts" everywhere — dotted grids, pixel dithering, hairline rules, monospace labels, product-UI screenshots floating on textured color fields.

**Emotional read:** precise, confident, slightly nerdy/industrial, expensive but not decorative. Almost no rounded corners, almost no shadows, no gradients of the "soft SaaS" kind — texture replaces decoration.

### The 7 signature moves (what makes it recognizably this style)

1. **Marker-pen highlight.** Key words in headlines get a flat lime rectangle behind them, sharp corners, ~2–3px vertical padding (`.mark`).
2. **Sharp rectangle = default shape.** Buttons, cards, tables, chips: `border-radius: 0` (or 1–3px). Pills (`9999px`) are reserved for tiny status dots/avatars.
3. **Pixel dither instead of gradients.** Color fields behind product shots are pixel-noise/dither ramps (green → yellow → orange), plus dotted 8px grids.
4. **Stepped "pixel dissolve" section transitions.** White → black boundaries break into a stair-step mosaic of squares instead of a straight line.
5. **Uppercase mono-ish eyebrows** with a 4px lime bar: `PRODUCTS`, `INTEGRATIONS`, `RELIABILITY`, `CUSTOMER STORIES`.
6. **Product UI as the hero art.** No stock illustration: layered fake dashboard windows with hairline borders, 1px table rules, check/cross glyphs.
7. **One accent, used sparingly.** Lime appears in maybe 3% of the pixels — highlight, eyebrow bar, chart pixels, CTA band. Everything else is black/white/grey.

---

## 2. Color system

Extracted CSS variables (`--v2-*`) are the real source of truth.

### Neutrals / surfaces
| Token | Value | Use |
|---|---|---|
| `--v2-color-bg` | `#ffffff` | page canvas, cards |
| `--v2-color-bg-page` | `#eeeeee` | secondary page wash |
| `--v2-color-tint-strong` | `#f5f5f5` | secondary button fill, table zebra |
| `--v2-color-tint-mid` / border | `#e2e2e2` | hairline borders |
| `--v2-color-frame` | `#d1d1d1` | card outline on white |
| `--v2-color-tint` | `#c3c3c3` | disabled / faint rules |
| `--v2-color-void` | `#000000` | text, primary button |
| `--v2-color-shade` | `#111111` | dark section bg |
| `--v2-color-border-dark` | `#2a2a2e` | dividers on dark |

### Text
| Token | Value | Use |
|---|---|---|
| `--v2-color-text` | `#000000` | headings, high-emphasis |
| `--v2-color-text-subtle` | `#555555` | body copy (18px hero sub) |
| `--v2-color-text-faint` | `#6f6f6f` | captions |
| `--v2-color-text-muted` | `rgba(38,38,38,.32)` | meta labels |
| `--v2-color-text-on-dark` | `#ffffff` | dark section headings |
| `--v2-color-text-on-dark-subtle` | `rgba(255,255,255,.65)` | dark section body |
| `--v2-color-on-shade-strong` | `#e4e4e7` | dark heading secondary |
| `--v2-color-on-shade-body` | `#bcbcc4` | dark body text |

### Accents
| Token | Value | Use |
|---|---|---|
| `--v2-color-accent-lime` | `#dbf530` | **the** highlight / marker color |
| `--v2-color-volt` | `#f7fe62` | badge fill, lime-tinted panels (lighter, more yellow) |
| `--v2-color-accent-green` | `#56a600` | product/data accent |
| `--v2-color-accent-deep-green` | `#23776a` | deep green accents |
| `--v2-color-infra-green` | `#0b4f36` | dark green ink on light green |
| `--v2-color-moss` | `#a6c83d` | secondary green |
| `#ffe601` | bright yellow | certificate product texture |
| `#ffc299` | peach | PAM product texture |
| `--v2-color-code-fg` | `#8fdc5a` | terminal/code text on black |

### Semantic
| Role | Text | Background |
|---|---|---|
| Error / expired | `#b82924` | `#faebeb` |
| Success / active | `#3ba55d` (border/icon), `#166534`-ish text | `#e8f5ec` |
| Warning / expiring | `#a16207`-ish | `#fdf3d7` |

**Usage rule:** white or `#111` background dominates; one saturated accent per section at most; accent never used for body text.

---

## 3. Typography

### Families
| Role | Family | Notes |
|---|---|---|
| Everything (UI + display) | **Alliance** (`alliance`, `.otf`, self-hosted) | Commercial Neo-Grotesk by Degarism. Weight 400 + 500 only. |
| Labels / code / timestamps | **JetBrains Mono 500** | OFL, free |
| Pixel/micro accent | **Departure Mono 400** | free pixel mono, used in small tags/glyphs |
| Fallback | Arial | `alliance Fallback` |

Only **two weights** are used (400 / 500). No bold 700 anywhere — emphasis comes from size, color, and the lime marker.

### Scale at 1440 (measured)
| Style | Size | Line-height | Tracking | Weight |
|---|---|---|---|---|
| Hero H1 | 47.52px | 52.27 (1.10) | −1.43px (−3%) | 500 |
| Section H2 | 36px | 39.6 (1.10) | −0.72px (−2%) | 500 |
| CTA H2 (final band) | 46px | 48.3 | −1.15px (−2.5%) | 500 |
| Card/feature H3 | 25.92px | 28.5 (1.10) | −0.52px (−2%) | 500 |
| Feature title (row) | 18–20px | 1.3 | −0.2px | 500 |
| Body large (hero sub) | 18px | 27 (1.5) | −0.18px (−1%) | 400, `#555` |
| Body | 16px | 24 (1.5) | −0.16px | 400 |
| Body small / card meta | 14px | 21 (1.5) | normal | 400 |
| Nav link | 14px | 21 | normal | 400 |
| Button | 12–14px | 1 | normal | 500 |
| Eyebrow (uppercase) | 12px | 13.2 | +0.24px | 500, uppercase |
| Micro label / chip | 10px | 15 | +0.4px | 500 |
| Mono label / timestamp | 12–13px | 1.4 | normal | JetBrains Mono 500 |

**Rules**
- Headline tracking is **negative and substantial** (−2% to −3%) — this is the main "expensive" cue. Never set 0 tracking on large type.
- Line-height on display type is tight: **1.10**.
- Body copy stays ≤ 65ch; hero sub is capped at **497px** wide.
- No text-shadow, no gradient text, no italic.

---

## 4. Layout & grid

| Measure | Value |
|---|---|
| Max page width | 1440px |
| Content container | **1296px** (72px side gutters) |
| Narrow text container | 720 / 640px |
| Wide blocks | 1135px |
| Hero split | 2 columns `644 / 596`, gap **56px** |
| Product feature grid | 3 columns `405.875 ×3`, gap **39.2px** |
| 4-up card row | 4 × 283px, hairline-divided |
| Footer grid | 12 col, gap 14px |
| Header height | **56px**, static (not sticky), 1px bottom border `#e2e2e2` |
| Section rhythm | eyebrow band → 72–96px gap → heading → content; big sections 500–1070px tall |
| Hero padding | 123px top / 112px bottom |
| Vertical spacing scale | 8 / 12 / 16 / 24 / 32 / 40 / 56 / 72 / 96 / 112 / 128 |

**Borders over shadows.** Almost every surface is defined by a 1px `#e2e2e2` / `#d1d1d1` rule. One soft shadow exists in the whole page (`0 1px 2px rgba(0,0,0,.06), 0 18px 40px -18px rgba(15,23,42,.18)`) for floating UI.

**Radii policy**
- `0px` for buttons, cards, chips, inputs, tables, images (default)
- `1–3px` for nested UI elements inside product screenshots
- `9999px` only for dots/avatars/tiny status pills
- Whole page radius audit: `0, 1px, 3px, 22%, 50%, 999px`

---

## 5. Components

### Header (56px)
White, 1px bottom border, logo left (28px tall), center-left nav at 14px `#52525b`, right cluster: star badge (`30.5k`, mono), secondary button "Talk to an expert" (`#eee`, 36px tall), primary "Get started for free" (black, 36px tall). Buttons use a `›` chevron glyph inside. Mobile: logo + hamburger.

### Buttons
| Variant | Fill | Text | Height | Padding | Radius | Font |
|---|---|---|---|---|---|---|
| Primary | `#000` | `#fff` | 36 (header) / 40 (hero) | `0 16px` | 0 | 14px/500 |
| Secondary | `#eee` | `#000` | 36 / 40 | `0 16px` | 0 | 14px/500 |
| Ghost link | none | `#000` | auto | – | – | 14px/500 + `›` |
| On-dark pill | `#fff` | `#000` | 28–32 | `0 12px` | 0–2 | 12px/500 |

Prefix **every** button label with `›` (chevron-right). This tiny detail carries much of the "tool" feel.

### Eyebrow label
`12px / 500 / uppercase / +0.24px`, preceded by a **4px × 14px lime bar** (`#dbf530`), sits above section content. Sometimes with a 12px line icon.

### Marker highlight (`.mark`)
Lime `#dbf530` rectangle behind words, `padding: 0.06em 0.18em`, radius 0, applied per-line inside the heading. Used 1–2 times per headline, on the *most meaningful* phrase.

### Status chips
`10px / 500`, padding `2px 8px`, radius 0, no border — flat tinted text:
- Active: green text on pale green
- Expired: `#b82924` on `#faebeb`
- Expiring soon: amber on pale amber
- Access-grant pills in PAM are outlined `1px` green/red with a clock icon.

### Cards
- White card: `1px solid #d1d1d1`, **no radius**, no shadow, `32–40px` padding.
- Feature rows separated by 1px rules, not card borders.
- Testimonial cards: full-bleed **grain/dither image** as background, quote directly on top (white 24–26px text over dark photo), name + role at bottom in 13px.
- Integration grid: 64–72px square tiles, sharp, brand logos in color, empty tiles as dotted-grid placeholders.

### Tables (inside product shots)
Header row: 10–12px uppercase `#808591`, `letter-spacing .4px`, 1px bottom border. Cells: 14px, ~44px tall, 1px `#e2e2e2` row rules, monospace for values/timestamps, green ✓ / red ✕ for booleans. No zebra except a very pale `#f5f5f5`.

### Footer
White, 532px tall: logo left + 6 columns (`PRODUCT`, `USE CASES`, `DEVELOPERS`, `RESOURCES`, `LEGAL`, `CONTACT`), column headers 10–11px uppercase letterspaced `#6f6f6f`, links 14px `#000` with 8px vertical rhythm. Bottom bar: mono uppercase `© 2026 INFISICAL` + legal links + theme toggle.

### Forms
Sharp 1px `#e2e2e2` inputs, 36–40px tall, black focus ring (1px, no glow), label 12px uppercase.

---

## 6. Signature visual devices (the differentiators)

1. **Dotted blueprint grid** — 8px dot grid at ~6% opacity, sometimes inside dashed 1px boxes with small square "nodes" at intersections.
2. **Pixel-dither color fields** — a rectangle filled with a noise/dither ramp (green, yellow, orange, grey) placed *behind* a product screenshot, offset so it bleeds out on one side.
3. **Stepped section transitions** — 24–28px black squares in a stair pattern turning white into `#111`.
4. **Pixel data-viz** — bar/area charts drawn as 1px-ish square particles in lime → grey, rather than smooth SVG areas.
5. **Marquee logo strip** — 96px row of monochrome customer logos, duplicated, infinite scroll, fading at edges.
6. **Micro pixel glyphs** — tiny 4×4 square icons (screen, lock, arrow) instead of outline icons in some labels; line icons elsewhere (1.5px stroke, 16px).
7. **Corner brackets** — occasional `⌐ ¬` crop-mark corners around screenshots.

---

## 7. Motion

- 59 CSS animations running at rest on the homepage; all subtle and ambient.
- Scroll-reveal: content fades/translates in ~400–600ms, `ease-out`, stagger 60–80ms.
- Marquee: continuous linear, ~30–40s per loop, no pause on hover.
- Hover: buttons invert (black↔white / `#eee`→`#000`), links underline or shift 2px; no scale/zoom.
- Cursor-driven: none observed (no custom cursor, no tilt cards).
- No parallax on the main column; product screenshots are static stacks.
- Reduced motion: everything should collapse to opacity-only (most reveal is transform + opacity).

---

## 8. Page blueprint (homepage, 10,205px tall at 1440)

| # | Section | Height | Construction |
|---|---|---|---|
| 1 | Hero | 900 | Left: lime webinar badge → H1 with 2 lime marks → 18px/`#555` subcopy (497px) → black + grey buttons. Right: 4 stacked dashboard windows with dropdown popover. Background: dotted grid + scattered pixel squares in lime/peach/blue. Bottom: logo marquee. |
| 2 | Products intro | — | `PRODUCTS` eyebrow → centered H2 with lime phrase, enclosed in a dashed box with node squares → centered subcopy → centered black CTA. |
| 3 | Secrets Management | ~700 | Lime-marked H3 left + body + right "Explore…" button; below: 2-col — 3 feature blocks (icon eyebrow / copy / `›` link) left, product table over green dither field right. |
| 4 | Pixel dissolve → Agent Vault | 1071 dark | `#111` bg, white 36px H2, 3-col feature row (line icon + 18px title + 15px `#bcbcc4` body), fake Slack card with lime "Agent" tag, white pill "See Agent Vault". |
| 5 | Certificate Management | — | Mirror layout (visual left, copy right), **yellow** dither field, table with status chips. |
| 6 | Privileged Access Management | — | Peach/orange dither field, replay table with mono timestamps + outlined access pills, timeline scrubber. |
| 7 | Integrations | — | Grey noise band, white card with logo grid + dotted placeholders, right column copy with lime mark, ebony hr. |
| 8 | Reliability | — | `RELIABILITY` eyebrow → H2 with lime stat → right black CTA → **pixel histogram** chart → 4 hairline-divided capability cards. |
| 9 | Customer stories | — | `CUSTOMER STORIES` eyebrow → H2 with lime word + right CTA → 3 grain-textured quote cards (horizontal row, overflow). |
| 10 | Final CTA | 496 | Full-bleed lime dither band, centered 46px H2, black CTA + ghost "Request a demo". |
| 11 | Footer | 532 | 6-column link grid + mono bottom bar. |

---

## 9. Responsive behavior
- 1440 → 1296 content; at ~1024 the 2-col splits stack, product visuals go full width above copy.
- 800: nav collapses to logo + hamburger; hero becomes single column; H1 drops to 32px/35.2 (see earlier 800px measurement), body 16px.
- 390: everything single column, buttons full-width-ish, logo marquee still runs, section paddings drop to ~64px.
- Type scales via `clamp()` (~32px → 47.5px hero; 30 → 36px H2).

---

## 10. Do / Don't

**Do**
- Use 1px hairline borders and 0 radius as the default geometry.
- Keep exactly one saturated accent per view; let white space and rules do the work.
- Set tight negative tracking on headings, 1.10 line-height.
- Use uppercase 12px eyebrows with the lime bar to label every section.
- Put real product UI (tables, terminals, cards) in the hero, not illustrations.
- Use texture/noise/dither where a normal SaaS site would use a gradient blob.

**Don't**
- Don't round corners on cards/buttons (this is the tell).
- Don't add drop shadows, glows, or soft gradients.
- Don't use more than two weights, or any italic.
- Don't use the lime for body text or large fills except the single final CTA band.
- Don't center every section — alternate left/right asymmetric product blocks; only the intro/section headings center.

---

## 11. Adapting this to a finance product
- Swap lime for your brand accent (finance-friendly: acid green, copper, or signal blue) — the *structure* still reads as Infisical.
- Keep the "one product surface in the hero" rule: for finance, that's a portfolio table / transaction ledger / risk dashboard — hairline rules and mono numerics translate perfectly.
- The dither fields become **data fields**: put sparkline/particle charts inside them.
- Mono is your friend for money, tickers, timestamps, percentages.
- Credibility section: swap the logo marquee for regulator/bank/certification marks, keep the greyscale treatment.
- Trust scales: replace "10 billion secrets" with AUM/transactions/uptime stats in the same lime-marked pattern.

---

## 12. Licensing / ethics guardrails
- **Alliance** is a commercial typeface (Degarism). Do **not** ship or self-host Infisical's `.otf`. Buy a license or substitute (§ Typography alternatives below).
- Don't reuse Infisical's logo, wordmark, product screenshots, customer photos, testimonials, or copy.
- Recreate the *system* (geometry, rhythm, texture language), with your own assets and words.
- The textures are the easiest thing to regenerate from scratch: SVG `feTurbulence` + pixel grids + a 2–3 color dither ramp reproduce the look without any borrowed asset.

### Free font substitutes (closest first)
| Need | Free option | Why |
|---|---|---|
| Alliance stand-in | **Geist** (OFL) | neo-grotesk, similar tight apertures, great at 500 |
| Alt | **Instrument Sans** (OFL) | slightly warmer, close rhythm |
| Alt | **Switzer / General Sans** (Fontshare, free) | Swiss proportions, 400/500 |
| Mono | **JetBrains Mono** (OFL) | same as source |
| Pixel accent | **Departure Mono** (free) | same as source |

---

## 13. Starter tokens
See `tokens.css` in this folder — a drop-in token sheet + the four signature utility classes (`.mark`, `.eyebrow`, `.btn`, `.chip`, `.dither`).
