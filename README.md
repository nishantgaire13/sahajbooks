# SahajBooks

Marketing site for SahajBooks — UK payroll, bookkeeping, VAT, corporation tax
and year-end accounts delivered remotely by an ACCA qualified team.

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4.
The visual language is adapted from the Infisical design study in
`design-research/infisical/STYLE-SPEC.md`, re-tuned to the SahajBooks green.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm start
npm run typecheck
```

Node 20.9+ required (developed on Node 26).

## Environment

Copy `.env.example` to `.env.local`.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for metadata, sitemap and JSON-LD. |
| `RESEND_API_KEY` | Enables contact-form delivery through Resend. Unset → the form returns a pre-filled `mailto:` draft. |
| `CONTACT_TO_EMAIL` | Inbox that receives enquiries. Defaults to `sahajbooks10@gmail.com`. |
| `CONTACT_FROM_EMAIL` | Verified sender. Must be a domain verified in Resend in production. |

## Routes

| Path | Notes |
| --- | --- |
| `/` | Homepage: hero console, services, compliance vault, cover grid, bundle band, testimonials, process. |
| `/services` | Centred hero, seven-service editorial index with a live workspace preview, buying options. |
| `/services/[slug]` | Seven detail pages (`payroll-rti`, `bookkeeping-vat`, `corporation-tax`, `year-end-accounts`, `self-assessment`, `cis-scheme`, `management-accounts`). |
| `/pricing` | Three bundle plans with monthly/annual billing, individual fees and the MTD check folded away, FAQ. |
| `/about` | Hero illustration, stats strip, "The work", four-step "How we work", closing call to action. |
| `/contact` | Hero keyboard illustration, contact channels and the enquiry form (server action), styled as a filing window. |
| `/privacy`, `/terms` | Legal pages. |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | Generated from `app/`. |

Every client navigation lands at the top of the new page. `<html>` carries
`data-scroll-behavior="smooth"` so Next can switch smooth scrolling off for the
duration of a route transition; without that attribute the transition animates a
chain of `scrollIntoView` calls and the new page can open mid-scroll. Same-page
anchors (`#how-we-work` on About, `#mtd` on Pricing) still glide.

## Security

- Per-request CSP with a nonce, issued in `proxy.ts`. `script-src` uses
  `'strict-dynamic'` with no third-party origins; `object-src` and `base-uri`
  are locked down; `frame-ancestors 'none'`.
- Because the nonce must match the rendered HTML, the layout reads `headers()`
  through `components/json-ld.tsx`, so every route renders dynamically. This is
  deliberate: a statically cached page would ship a stale nonce.
- Static headers in `next.config.ts`: HSTS with preload, `X-Frame-Options:
  DENY`, `nosniff`, `Referrer-Policy`, COOP/CORP, a restrictive
  `Permissions-Policy`, and `poweredByHeader: false`.
- Contact form: Zod validation, honeypot, in-memory per-IP rate limit, length
  caps, and no secret ever reaches the client.
- No analytics, no advertising cookies, no third-party scripts.

## SEO

- Per-page `metadata` with canonicals, Open Graph and Twitter cards.
- Generated `opengraph-image` / `twitter-image` (1200×630) and `apple-icon`
  via `next/og`, using the Geist TTFs shipped in `node_modules/geist`.
- JSON-LD: `AccountingService`/`ProfessionalService`, `WebSite`, `Service`,
  `FAQPage`, `ItemList`, `BreadcrumbList`. Rendered with the CSP nonce and
  `<` escaped.
- `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, semantic headings and
  skip link.

## Type and colour

- Display and UI type: **Alliance** by Degarism Studio, self-hosted through
  `next/font/local` from `fonts/`.
  - `Alliance No.2 Regular` (`400`, `...Woblo.alliance.otf`) is the primary
    face and drives both `--font-sans` and `--font-display`. It is the exact
    cut Infisical ships as `AllianceNo2`, so headings render identically.
  - `Alliance No.2 Light` (`300`) is registered alongside it, so display sizes
    can step down to a real weight instead of a synthesised one.
  - Heading rules declare `font-weight: 500`; with only 300/400 registered this
    resolves to the Regular face. `font-synthesis-weight: none` in
    `app/globals.css` stops the browser faking a bolder cut, which is what keeps
    the headlines matching Infisical. Registering a real 500 later means adding
    it to the `localFont` array only.
  - `Alliance No.1 Light` remains in `fonts/` but is not registered.
- `JetBrains Mono` via `next/font/google` (`--font-jetbrains` → `--font-mono`)
  for the small uppercase labels (`mono`, `eyebrow`, `mono-label`), timestamps
  and tabular figures. The OG/Twitter images use the Geist TTFs from
  `node_modules/geist` inside `next/og`.
- Logotype: **Inter Tight** `700` via `next/font/google` (`--font-logotype`,
  `.logotype` in `app/globals.css`). Alliance ships no bold cut and
  `font-synthesis-weight: none` blocks a faked one, so the bold wordmarks get a
  genuine heavy grotesque: the SahajBooks lockup and the partner names in the
  stack strip. Headings keep Alliance.
- `Poppins` `400/500/600/700` via `next/font/google` (`--font-dash`) is scoped
  to the service dashboard mockups in `.dash`. It is the only place on the site
  that uses it — the product screenshot deliberately reads as a different
  artefact from the marketing type.
- `Geist Sans`/`Geist Mono` npm packages are no longer loaded by the layout.
- Tokens live in `@theme` at the top of `app/globals.css`. Change `--color-mark`
  and `--color-brand` to re-tune the whole site.

The headline marker (`.mark`) is a **full-coverage** band —
`background-size: 100% 0.96em` at `0 0.1em` — so glyph tops and descenders stay
covered and dark text remains legible when the mark sits on a dark surface.
`.mark--deep` swaps in `--color-mark-2` for nested/emphasis cases.

## Brand assets

- `public/sahajbooks-logo.svg` — the supplied logo, metadata/C2PA stripped and
  served as a plain SVG (`components/logo.tsx` renders it at 28px). Reused as
  `app/icon.svg` for the favicon.
- `public/images/gradient/` — the supplied Infisical gradient plates, renamed for
  clarity. They are used at **full strength**, the way infisical.com uses them:
  a coloured plate with a card or a block of copy overlapping it, never a faint
  wash behind a scrim.

  | File | Used in | Plate |
  | --- | --- | --- |
  | `cta.webp` | `CtaBand`, full bleed behind every closing call to action. | `#b5e389` |
  | `certificates.webp` | `PageHero` — a frame behind the side panel on inner pages. | `--color-mark-2` |
  | `pam.webp` | The "most popular" pricing card, framed on three edges. | `#c8eda0` |
  | `hero*.webp`, `secrets.webp` | Available plates, unused. The homepage hero stays plain and the compliance section is a black grain field, so neither takes a plate. | — |

  The crops ship as lime, gold, red, lilac and violet, so hue-rotation turned
  saturated reds muddy. Instead `.grad-plate` (in `app/globals.css`) paints a
  brand-green `--plate` and blends the crop into it as a duotone:

  ```css
  .grad-plate { background-color: var(--plate); isolation: isolate; }
  .grad-plate > img {
    filter: grayscale(1) contrast(1.08) brightness(1.04);
    mix-blend-mode: multiply;
  }
  ```

  The crop supplies luminance, the plate supplies the SahajBooks green, so every
  asset reads as one family while keeping its original dithered texture. Add a
  new placement with a `.grad-plate--<name>` class that sets `--plate`. Every
  plate is decorative (`aria-hidden`) and sits behind content.

### Editorial illustrations

`components/illustration.tsx` renders one cut-out drawing through `.art`. About,
Pricing and Contact all place it in `PageHero`'s `visual` slot: beside the copy
above 1024px, stacked under it below. (`PageHero` still accepts a
full-shell-width `band`, which no page uses at the moment.)

| File | Page | Placement |
| --- | --- | --- |
| `images/about/card-to-phone.webp` | About | Hero, right column, 620px cap |
| `images/about/cube-monitor.webp` | About | "How we work" aside, 360px cap |
| `images/pricing/card-swipe.webp` | Pricing | Hero, right column, 620px cap |
| `images/pricing/franklin.webp` | Pricing | Questions aside, 360px cap |
| `images/contact/keyboard-typing.webp` | Contact | Hero visual, right column |

The source PNGs live in `transparent/`. They are already cut out on alpha, so
they are only trimmed to the artwork and re-encoded as WebP: no keying, mat,
border, shadow or caption. Every placement opts out of `.art__wash` because the
neon linework carries its own contrast on both papers; the plate stays available
for artwork that needs it. `.art--fade` adds a 4.5% edge mask for artwork that
runs off the file edge, currently only the About hero, where the sleeve dissolves
into the page.

The pricing band is a 1536x479 frieze and keeps its own ratio at every width:
cropping it on phones cuts the two hands apart.

## Partner logos

`components/logo-rail.tsx` renders the software row under the hero, and
`components/stack-logos.tsx` supplies the lockups. Xero, QuickBooks and Sage are
the supplied SVGs from `icons/`, inlined so they inherit `currentColor` and stay
sharp at any size. FreeAgent, HMRC MTD and Companies House are set as wordmarks
in the logotype face (Alliance was too thin at this size), with the MTD tag in
JetBrains Mono.

On desktop the rail follows infisical.com rather than a scrolling marquee: a grid
of 56px slots spaced `clamp(20px, 2.4vw, 38px)` apart, six across. Every slot
stacks two layers on an 8s cycle with a short, sequential handoff: the outgoing
mark lifts and blurs out between 40% and 44%, the incoming one rises into focus
from 42% to 46%. Their ramps only touch for a fraction of a second, so a slot is
never two legible marks superimposed, and the six slots never repeat a brand.
`prefers-reduced-motion` stops the swap and shows all six slots at once.

Below 1024px the grid becomes a single line: `.logo-marquee` holds the six
lockups twice and the track drifts left over 26s, wrapping seamlessly when the
second copy reaches the start. The band is masked at both edges so marks fade
rather than clip. Reduced motion stops the drift and leaves one static line.

Lockups scale in `cqw` units against their slot (`container-type: inline-size`),
so the wordmarks shrink with the column instead of overflowing at 390px. Marks use Infisical's flattening filter (`saturate(0) contrast(0.62)
brightness(1.16)` plus `multiply`) and the band carries a feTurbulence
`.grain-layer` at 50% overlay, which is what gives the SVGs and wordmarks their
printed texture. The band exposes a single `sr-only` list of the six names; the
animated rail is `aria-hidden`.

## Signature patterns

### Section break and framed heading

`components/section-break.tsx` exports the two pieces that open the homepage
services section, matching Infisical's blueprint geometry:

- `SectionBreak` builds the 128px break: a 40px gradient tile at the content
  edge, hairline rules at `0` and `40px`, then the mono label in the remaining
  88px. The label carries a 1.7 × 13.5px `--color-brand` tick. Every decorative
  span is `aria-hidden`, so the plain text label is the only thing announced.
- `FrameHeading` wraps copy in a 720px-max frame with a solid border and eight
  dashed guide spans — four horizontal halves (`.frame-cross--tl/tr/bl/br`) and
  four vertical halves (`.frame-cross--vl-*/vr-*`). They are clipped by the
  section band, so the guides run out to the page edges and down through the
  padding instead of stopping at the frame.

Heading sizes inside the frame use `.h-section`:
`clamp(2rem, 1.45rem + 2.2vw, 3rem)` at weight 400 and line-height 1.06.

### Service feature blocks

`FeatureBlock` in `app/page.tsx` renders the payroll, bookkeeping/VAT and
annual-accounts rows from one component:

- `.feature` is a 4/8 grid (copy / stage); `.feature--reverse` swaps the order
  without changing the DOM order or the mobile stack.
- Shared chrome: `.feature__meta` (eyebrow only), `.feature__title`
  with the `.mark` band on the key phrase, `.feature__body`, a three-item
  checklist and a `.link-arrow` CTA. The per-service “from £x per month” line
  beside the eyebrow is gone; pricing is stated only on `/pricing`. The Explore
  link is the one red accent on the page (`--color-accent-red`), so each block
  closes on a deliberate editorial mark in both themes.
- `.feature__stage` is a dark green, gritted mat: a diagonal gradient wash, a
  blueprint grid masked with a radial fade (`.feature__stage::after`) and a 24%
  `grain-layer--panel`. The `ServiceVisual` sits on it edge to edge — no dither
  tile, no floating window, no facts strip.
- The same stage is reused on `/services/[slug]`, so the two page types share
  one silhouette.

### Hero console

`components/hero-console.tsx` is the full-width product screenshot under the
homepage hero. It is ordinary DOM and CSS — no video, canvas or JavaScript
clock:

- One 26s `linear` loop drives the whole act: the pointer leaves the
  bottom-right, visits the VAT nav item, the search field, the approve button
  and the chart tooltip, then returns. Targets are percentages of the console,
  so the choreography keeps its aim when the layout shifts.
- A second timeline runs the UI reactions on the same clock: the nav pill
  flashes, the search field takes focus and types `Q4 VAT return` on a
  `steps()` ramp, the caret rides the right edge of the typed text, the approve
  button presses, the toast arrives and the chart tooltip opens.
- The pointer is a white-outlined SVG. Instead of a ripple it leaves a short
  trail of four brand-green pixels, each a beat behind the last (positive
  `animation-delay` on the shared `hc-cursor` keyframes). A click scatters a
  3×3 grid of pixels (`.hc__burst`) from the pressed point. Both effects are
  pure colour with no ring or disc, so they read the same in light and dark.
- Everything is gated to ≥1300px, where the console reaches its 1120px maximum
  and the percentage targets land on the real controls. Below that the console
  keeps its ambient motion (bars, donut, status lines) and hides the pointer,
  trail, bursts and toast rather than mis-aim them.
- The screenshot keeps a fixed light palette in both themes (`--hc-*` tokens).
  The account chip reads **Nishant Gaire / NG** and the greeting is “Good
  morning, Nishant”.
- `components/hero-field.tsx` is the sparse 44px pixel field behind the hero.
  It renders ~190 cells at a 23% density and listens for the pointer only on
  ≥1024px fine-pointer screens. Each cell inside a 190px radius is pushed up to
  15px away from the cursor, easing out with the distance; cells outside the
  radius never move, and there is no glow or ring around the pointer. Ambient
  breathe and walk animations keep the field alive when the cursor is still.
  There is no mat behind the console — only blooms and the field. The fixed
  gradient clusters skip the area behind the headline, so no cell sits under the
  type.

The hero copy is fixed: “Accounting and Finance solutions to your business”
with “Payroll, bookkeeping, VAT and corporation tax run remotely by an ACCA
qualified team.” The trust line that used to sit under the buttons is gone. The
homepage headline runs plain, without the `.mark` band; the marker is kept for
inner pages. The “New / MTD for Income Tax starts April 2026” pill above the
headline is gone as well; the MTD check still lives on `/pricing#mtd`.

Below 640px the hero becomes a bold three-line masthead: the headline runs at
`clamp(2rem, 8.8vw, 2.6rem)` with balanced wrapping, so it stays large on a
phone instead of shrinking to a caption. The two CTAs sit on one row at 40px
high, and the primary label shortens to “Book a call” through `.hero-cta__short`
so both fit without wrapping. Feature copy tightens to 13.5px with smaller gaps.

Phones drop the bookkeeping, compliance, payroll and “Also covered” blocks
entirely, so the homepage runs hero, logos, the services intro, the moving
stories and the closing call to action. “How we work” stays from 768px up. The
customer wall keeps its upward drift in a single column, and the logo marquee
fits four marks in view and runs in 14s.

Dashboard density follows the container, not the viewport. Under 700px the hero
console hides the spend/activity pair and shortens its chart; the service
dashboards always show just the balance, KPIs and cashflow chart, dropping the
quick-action row, recent-transactions table and side column. The same
`@container` rules therefore compact the dashboards on service pages too.

### Home page composition

Beyond the service blocks, `app/page.tsx` carries four sections:

- **Cover grid** — exactly five remaining services (CT600, year-end accounts,
  SA100, CIS and management accounts) as `.cover-card` links. Five across above
  1100px, three across to 768px, then one compact row per service on phones;
  each card lifts a green edge and arrow on hover.
- **Bundle band** — `.bundle` is a dark, grain-lit link to `/pricing` with a
  moving glow and blueprint grid, priced from £150/mo and naming what sits in
  Starter, Growth and Scale so the band matches the pricing page.
- **Customer stories** — `components/testimonials-grid.tsx` renders the nine
  stories as dashed cards in a 3/2/1-column grid that glides slowly upward on a
  46s loop. The set is duplicated inside `.tgrid__track` so the loop has no
  seam, and the band is masked at the top and bottom so cards fade in and out of
  the moving window. Hovering the wall holds it still. Below 768px the same loop
  runs in a single column inside a shorter window with a stronger fade at both
  edges, so the stories stay in motion on phones. Six stories carry a portrait from `public/images/testimonials/`;
  the rest keep a mono initial badge. An SVG `GridPattern` wash is masked into
  the top of each card and three blurred radial ellipses sit behind the section.
  Reduced motion stops the loop and shows one static set.
- **How we work** — `.steps` is a four-column journey with a travelling pulse
  on the connector. Each step gets its own green-family hue through `--tone` /
  `--tone-soft`, assigned by `nth-child` rules in `app/globals.css` with a
  brighter set for dark mode. Hidden below 768px.

### Services index

`app/services/page.tsx` uses the centred `PageHero` — breadcrumbs, eyebrow,
headline, one body sentence, two buttons and a mono reassurance line — then
hands the page to `components/service-tiles.tsx`, a small client component.

- The seven services are hairline `.svc-row` links in one editorial list: mono
  number and category, service name, tagline and the fixed fee in place. The fee
  unit (`per month`, `per year`, `per return`) is shown from 640px up; phones
  keep the amount only so each row stays two lines.
- From 1024px a `.svc-preview` window sits in the right column, sticky under the
  header. Hovering or focusing a row swaps the preview to that service's
  workspace: a chrome bar with path and status chip, primary and secondary
  metric, a ten-bar trend and two ledger rows, closing on the next deadline.
  The inner panel fades up when it changes; reduced motion removes the fade.
  Below 1024px the preview is hidden and the list carries the section alone.
- The list closes on an eighth, green-tinted row for bespoke work, which links
  to `/contact` and quotes on scope.
- Below the index, “How to buy” is a centred `SectionHead` over a hairline
  three-column `.svc-buy` band (single service, bundled plan, bespoke scope) and
  a link to `/pricing`; the homepage keeps the same pricing intent through the
  bundle band.

### Pricing, about and contact

The three editorial pages share `PageHero`, now in its left-aligned form: the
copy sits in the left column and each page supplies its own artwork. Nothing in
the three mastheads is centred.

- **Pricing** (`components/pricing-plans.tsx`) shows three bundles and nothing
  else above the fold. The hero passes the card-swipe drawing as a `visual`, the
  same slot About and Contact use, and the Questions aside carries the Franklin
  collage. On phones the plan padding, price and feature rhythm tighten, and the
  Franklin collage is hidden so the FAQ closes the page cleanly. A monthly/annual
  switch changes every figure; annual is ten months of the monthly rate
  (`monthly * 10 / 12`, rounded), so the yearly total is always two months free.
  Motion is CSS-only, no animation dependency:
  - `IntersectionObserver` adds `.is-in` once the grid enters the viewport.
  - Cards rise and fade with a 95ms stagger (`--i`); above 1024px the outer two
    sit back in perspective (`rotateY`, `scale .94`) and the popular card lifts
    `18px`, all with a 900ms `cubic-bezier(.16,1,.3,1)` transition.
  - Hover lifts the card again and deepens its shadow; the switch thumb slides
    over 420ms and eight CSS pixels burst from the switch (`price-spark`).
  - Prices count up over 520ms with `requestAnimationFrame`; reduced motion
    swaps them instantly and disables the card and confetti motion.
- **Individual fees** and the **MTD eligibility check** are folded into
  `<details>` rows below the plans, so the page stays short until asked.
- **About** keeps five blocks: the hero with the card-to-phone drawing, a stats
  strip, "The work" as a hairline numbered list, "How we work" as four steps
  beside the cube drawing, and the closing call to action. It is deliberately
  short: no promises grid, no testimonial cards, no ASCII art. On phones the
  stats become a 2x2 grid with the detail lines removed, the hero buttons stack
  full width, and the cube drawing is hidden so the four steps carry the section.
- **Contact** passes the keyboard drawing as the hero `visual`, so the copy and
  the illustration sit side by side above 1024px and stack below it. The neon set
  carries its own contrast, so every placement sets `wash={false}` and never gets
  the dark-mode plate. Below the hero, three channel cards pair with the `.enquiry`
  window: a dark top bar with status (`Draft`, `Sending`, `Received`, `Action
  needed`), a pale green left rail with numbered steps, and two numbered panels
  for details and scope. Selects use a custom hairline chevron instead of the
  browser arrow. Below 900px the channel cards become one bordered list of
  compact icon rows, their notes are hidden, and the form drops its helper lines
  so the fields and send button carry the block.

### Mobile layout

The phone pass is a deliberate second composition, not a squeezed desktop. It
lives at the end of `app/globals.css` under `Mobile polish`, so the desktop rules
stay untouched.

- Section padding opens to 48px, page-hero copy drops to 15px with a 1.55
  line-height, and CTA bands use a 48px pad with a 26px gap before the buttons.
  Every heading gets `text-wrap: balance`.
- Shared copy is shorter rather than hidden, so phones and desktop read the same
  sentence: service intros, process steps, bundle audiences, plan inclusions and
  the closing calls to action are all one or two lines.
- Buttons never share an edge. The hero keeps its two CTAs side by side and
  equal width (each takes half the row from 320px to 639px), and the homepage
  closing band (`.cta-band--lean`) drops its sentence and footnote and puts both
  buttons on one row at 42px. Other CTA groups stack full width with a 10px gap.
- Phone tap targets are padded to at least 32px high without changing the
  layout: footer and legal links, breadcrumbs, legal contents, inline prose and
  enquiry links, the logo, the theme switch, service prev/next links and the
  pricing/MTD folds. Mono micro-labels rise to at least 9px on phones.
- About stats are a 2x2 grid at roughly 90px per cell, with 12px labels and no
  detail line. Work and step rows compress to 16px of vertical padding.
- Contact channels are hairline rows from 320px to 899px, then three cards from
  900px. The enquiry form sends full width and hides its explanatory sub-lines on
  phones.
- Pricing cards reduce padding and margins, and FAQ rows settle at 15px of
  vertical padding. Both `<details>` folds stay closed on load.
- The footer (`components/site-footer.tsx`) is a short brand block over a 2x2
  link grid: Services and Company on row one, Legal and Social on row two. Four
  columns return at 768px and the brand sits beside the links at 1024px. The
  closing bar keeps the copyright, ACCA line, privacy, terms and new-client
  status. The location and hours line is hidden on phones.
- The hero console keeps its cursor act on phones through
  `hc-cursor-mobile`, aimed at the stacked dashboard rather than the desktop
  rail. Homepage blocks marked `.home-mobile-hide` (bookkeeping, compliance,
  payroll and the “Also covered” stack) are removed below 768px.


### Service dashboard

Every service renders the same product screenshot — `components/
service-dashboard.tsx` — with its own caption and figures. Only the content
changes, so the seven visuals match one another exactly.

- The reference is a modern finance app: a pale mint rail with a lime active
  pill, a top bar with search, help, alerts and an avatar, a dark balance card,
  three KPI cards, four quick actions, a paired income/expense bar chart, a
  transactions table, a donut statistic and an activity feed.
- `SahajBooks` branding replaces the original wordmark, with the mark from
  `public/sahajbooks-logo.svg`. Content is rewritten for payroll, bookkeeping,
  VAT, CT600, year-end, SA100, CIS and management accounts.
- The account chip reads **Nishant Gaire / NG** in every dashboard, matching the
  hero console. Other staff names are illustrative and distinct from the owner.
- The mockup is set in **Poppins** (`--font-dash`, 400–700), deliberately not
  Alliance: a real app screenshot should not share the marketing typeface. It is
  the only place on the site that uses it.
- It keeps a fixed light palette in both themes (`--dash-*` tokens) because it
  depicts a product, not a themed surface.
- `.dash` is a `container-type: inline-size` container. At 720px the aside drops
  under the main column and splits into two; at 560px the rail becomes an
  icon-only 46px strip and the balance card goes full width with its facts at
  the right edge; at 420px the KPIs fold to 2×2 with the third as a wide strip,
  the dates column is dropped and the aside becomes one column. This keeps the
  mockup intact from 320px to the 810px stage on desktop.
- The whole screenshot is a single `role="img"` with an `aria-label` summarising
  its figures; the service pages also caption it “figures shown are examples”.
- The donut normalises its slice percentages, so a dataset that does not add up
  to exactly 100 still closes the ring.

### Theme

The site ships a light and a dark theme with a header switch.

- `components/theme-script.tsx` runs before paint with the request CSP nonce. It
  reads `localStorage["sahajbooks-theme"]` (falling back to
  `prefers-color-scheme`) and writes `data-theme` plus `color-scheme` on
  `<html>`, so a dark-mode visit never flashes white.
- Dark mode is a token override on `html[data-theme="dark"]` in `app/globals.css`
  — paper `#0b0f0c`, ink `#f1f5ec`, brand `#4a9e6d`, brand ink `#96d8ae`. Every
  Tailwind utility that references a token follows automatically. Fixed-colour
  pieces (product surfaces, chips, fields, partner logos, the CTA plate) get an
  explicit patch at the end of the stylesheet.
- `components/theme-toggle.tsx` is a segmented sun/moon switch in the desktop
  header and, compact, beside the mobile menu button. Its active icon and label
  are chosen by CSS from `data-theme`, so it renders correctly in the first
  frame; the handler only flips the attribute and persists the choice. It also
  follows OS changes until the visitor makes an explicit choice.
- `viewport.colorScheme` and the two `themeColor` entries keep browser chrome in
  step with the page.

### Compliance vault

`components/compliance-flow.tsx` renders `#compliance`, rebuilt from Infisical's
Agent Vault rather than a generic dark band:

- `#111111` surface, dark grain overlay, white first heading line and
  `.vault__title-muted` (`#bcbcc4`) second line, body copy in `#bcbcc4`.
- A records card with a scan sweep and cycling status line, connected by a
  dashed pipeline: marching dashes, travelling `.flow__pulse` dots, popping
  checks and the ACCA-review → HMRC nodes.
- The white `.btn--on-dark` stays white and hovers to `#d1d1d1` with black text
  — the exact value Infisical uses. It never turns brand green.
- `.pixel-band` elements above and below dissolve the section into the page.
  `prefers-reduced-motion` holds the pulse, scan and status cycle still.
- On phones the pipeline and the card's ledger rows are hidden, so the section
  keeps one compact status card plus the three supporting points; those use a
  one-line `.vault-point__body--short` summary and the section padding drops to
  40px.

### Buttons

All buttons share one base: a square 44px control, an arrow glyph, a 420ms glitch
label on hover (`components/glitch-buttons.tsx`), and a fine grain overlay.

- The grain is `.btn::after` — a feTurbulence tile at `mix-blend-mode: overlay`
  that fades to 0.5 opacity on hover. Combined with the grey fill it is what
  gives the surface Infisical's noisy quality.
- Hover never inverts to black. Light secondary goes `#eeeeee → #d1d1d1` with
  the label unchanged; outline goes transparent → `#ececec`; the white on-dark
  CTA goes `#ffffff → #d1d1d1`. These are Infisical's own values.
- Variants: `.btn--primary` (dark ink fill, white in dark mode), `.btn--secondary`
  (light grey), `.btn--outline` (hairline), `.btn--on-dark` (white, for the vault
  and the CTA plate), `.btn--mark` (lime accent).
- `components/glitch-buttons.tsx` is mounted once in `app/layout.tsx` and uses
  `pointerover` / `focusin` delegation, so no button markup changes:
  - The first meaningful text node is scrambled to random glyphs for 420ms,
    resolving left-to-right with per-character thresholds of `0.55–0.99` and a
    30% chance of a symbol. The original string and `minWidth` are restored on
    the final frame, so the label never reflows the button.
  - `.btn.is-glitching` adds a 2-step jitter keyframe. The effect is skipped for
    touch pointers and disabled entirely under `prefers-reduced-motion`.

## Content

All copy and pricing lives in `lib/content.ts` and `lib/site.ts`. Figures on the
service dashboards are illustrative examples, labelled as such on the service
pages.
