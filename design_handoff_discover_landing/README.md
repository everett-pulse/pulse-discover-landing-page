# Handoff: Pulse Discover — Marketing Landing Page

A single-page marketing site introducing **Pulse Discover** to small/indie ecommerce merchants and converting them into pilot/beta call bookings. Built as an HTML/React prototype; this package is for re-implementing it in your production stack.

---

## About the design files

The files in `source/` are a **design reference**, not production code. They were built with React 18 + Babel-in-the-browser (`<script type="text/babel">`) purely to make the prototype editable and fast to iterate on — they are not intended to be lifted into a production app.

Your task is to **recreate these designs in the target codebase using its existing patterns and libraries** (Next.js, Astro, Remix, plain Vite + React, etc.). If no production environment exists yet, choose what fits — for a marketing landing page I'd recommend **Next.js (App Router) + Tailwind** or **Astro + React islands** since both ship lightweight static HTML by default and let the form/calendar/tabs hydrate on the client.

Things to deliberately rewrite when porting:
- Replace Babel-in-the-browser with a real build step (Vite, Next, etc.).
- Replace the `--accent`, `--bg-opp`, etc. CSS custom properties with Tailwind tokens or your design system equivalents.
- Replace the in-prototype "Tweaks panel" (used only for design iteration in our environment) with whatever feature-flag / A-B system you use — it is not user-facing.
- Wire the booking form to your real backend / calendar (Cal.com, Chili Piper, HubSpot, etc.). The current implementation is a client-side mock that shows a success state but does not persist.

---

## Fidelity

**High-fidelity.** Colors, type scale, spacing, radii, shadows and interactions are final. Recreate pixel-perfectly. Layout, copy, and the booking form fields are also locked unless the PM says otherwise.

---

## Brand & design system

The page uses the **Pulse iD brand system** (Plus Jakarta Sans, orange primary). All tokens live in `source/assets/tokens.css`. Inline the relevant values into your codebase's token store — don't import this file at runtime.

### Color tokens

| Token | Hex | Used for |
|---|---|---|
| `--pid-orange` | `#FF8C23` | Primary accent — CTAs, active tabs, highlighted offer |
| `--pid-orange-50` | `#FCDEC2` | Accent soft — chip backgrounds, focused inputs |
| `--accent-hover` | `#E87B14` | Primary button hover |
| `--accent-press` | `#C9690F` | Primary button press, dark text on accent-soft |
| `--pid-purple` | `#7F32CE` | Secondary accent (purple stat card border-top, redemption tracked chip) |
| `--pid-blue` | `#494CFE` | Tertiary accent (blue stat card border-top, order attached chip) |
| `--pid-neutral-900` | `#1B1B1B` | Primary text, Commercial section background |
| `--pid-neutral-600` | `#505050` | Secondary text (muted) |
| `--pid-neutral-400` | `#B7B7B7` | Tertiary text (faint), placeholders |
| `--pid-neutral-300` | `#E6E6E6` | Borders, hairlines |
| `--pid-neutral-50` | `#FBFBFB` | Soft background |
| `--bg-opp` | `#FBF5EE` | Opportunity section background (warm cream) |
| `--bg-jour` | `#FFFFFF` | Customer Experience section background |
| `--bg-pill` | `#F4F0FA` | Product pillars section background (pale lavender) |
| `--bg-book` | `#FFF1E0` | Booking section background (soft peach) |
| Hero gradient | Peach `#FFEAD2` → cream `#FFF3E2` → lavender `#F6ECFB` (180°) with orange `rgba(255,140,35,0.30)` radial at top-right and purple `rgba(127,50,206,0.22)` radial at bottom-left, plus a subtle 24px dot grid centered behind the content. See `.hero` rule in `styles.css`. |
| Success | `#1F9D55` (confirmation banner check icon) |

### Typography

Font family: **Plus Jakarta Sans**, weights 300–800. Self-host the TTFs in `source/assets/fonts/` or switch to Google Fonts.

| Token | Size | Where |
|---|---|---|
| Hero headline | `clamp(40px, 5.4vw, 68px)`, weight 800, line-height 1.04, letter-spacing -0.025em, `white-space: pre-line` to honor `\n` | Hero `<h1>` |
| Section title | `clamp(32px, 3.6vw, 48px)`, weight 700, line-height 1.08, letter-spacing -0.022em | Every section `<h2>` |
| Section sub (lead) | 20px, line-height 1.6, color `#505050` | Lead paragraph under each section title |
| Stat figure | 64px, weight 800, letter-spacing -0.04em, line-height 1 | Stat cards |
| Commercial figure | 36px, weight 800, letter-spacing -0.025em, line-height 1, accent color | Dark commercial cards |
| H4 / pillar title / panel title | 22px, weight 600, letter-spacing -0.015em | Pillar titles, booking panel head |
| H5 / journey step title | 18px, weight 600, letter-spacing -0.01em | Journey step titles, slot head label |
| Body | 16px, weight 400, line-height 1.6 | Default paragraph text |
| Small | 14px | Section subtitles in form, journey step descriptions |
| Caption | 12px | Stat footnote, form labels, footer |
| Overline | 11px, weight 600, tracking 0.12em, uppercase | All "THE OPPORTUNITY" / "CUSTOMER EXPERIENCE" eyebrows. Includes an `::before` 18px × 1.5px accent-colored bar. |

### Spacing scale (4px base)

`--space-1: 4` · `--space-2: 8` · `--space-3: 12` · `--space-4: 16` · `--space-5: 20` · `--space-6: 24` · `--space-8: 32` · `--space-10: 40` · `--space-12: 48` · `--space-16: 64` · `--space-20: 80`

### Radii

`--radius-sm: 6` · `--radius-md: 10` · `--radius-lg: 16` · `--radius-xl: 24` · `--radius-2xl: 32` · `--radius-pill: 999` · `--radius-full: 50%`

### Shadows

- `--shadow-xs`: `0 1px 2px rgba(27,27,27,0.04)`
- `--shadow-sm`: `0 2px 4px rgba(27,27,27,0.05), 0 1px 2px rgba(27,27,27,0.04)`
- `--shadow-md`: `0 6px 16px rgba(27,27,27,0.06), 0 2px 4px rgba(27,27,27,0.04)`
- `--shadow-lg`: `0 16px 40px rgba(27,27,27,0.08), 0 4px 12px rgba(27,27,27,0.05)`
- `--shadow-accent` (primary button, active tab, selected slot): `0 12px 28px rgba(255,140,35,0.22)`

### Motion

- `--dur-fast: 120ms`, `--dur-base: 200ms`, `--dur-slow: 360ms`
- `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)` — default for hover/state transitions
- `--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)` — used by the chip float keyframe

---

## Page structure

Single page, vertical scroll. Top to bottom:

1. Nav
2. Hero
3. Opportunity stats
4. Customer Experience (journey)
5. The Product (pillars)
6. Commercial case (dark section)
7. Next Steps (calendar + booking form)
8. Footer

Section backgrounds alternate intentionally (peach → cream → white → lavender → dark → peach → white) to create rhythm. Sections meet at straight horizontal lines — no decorative dividers.

---

## Sections in detail

### 1. Nav

- Sticky top bar, full-width, 72px tall, blurred white background (`rgba(255,255,255,0.78)` + `backdrop-filter: blur(20px) saturate(140%)`).
- Hairline bottom border appears once `window.scrollY > 12`.
- Left: Pulse iD SVG logo (26px tall) + 1px vertical divider + the word "Discover" in 18px semibold.
- Right: A single pill primary button labeled "Book a demo", linking to `#demo`.

### 2. Hero

- Full-width section, 64px top / 80px bottom padding, with the layered peach-and-lavender gradient described above.
- Two-column grid (`1.15fr / 1fr`, 64px gap), stacks to one column below 960px.
- **Left column**: H1 headline (with `\n` line breaks → CSS `white-space: pre-line`), 20px lead paragraph (max 540px wide, muted color), CTA row.
  - Headline copy: `Turning\ncheckout confirmation\ninto new revenue for merchants.` — the phrase **"new revenue"** is wrapped in `<span class="accent-word">` and renders in `--accent` (orange). The rest is `#1B1B1B`.
  - Lead copy: "Pulse Discover surfaces advertiser-funded offers at the post-purchase moment — without lifting a finger. You earn revenue on every redemption, your customers get something genuinely useful."
  - CTAs: primary 54px-tall pill "Book a demo" → `#demo` (with right-arrow icon, animates `translateX(3px)` on hover), and ghost "See how it works" → `#journey`.
- **Right column**: a vertical tab pill, then a centered iPhone-style mock, with three floating "proof" chips overlapping the phone on alternating sides.
  - Tab pill: 4 buttons (Beauty / Parenthood / Wellness / Fitness), one active at a time. Active state = orange background, white text, `--shadow-accent`. Inactive = muted-gray text, transparent.
  - **Phone**: 240×480, 36px outer radius, dark `#15161a` bezel, 8px inset gap, 28px inner radius on the screen. The active vertical drives merchant name, basket items, order ID, and offer cards.
  - **Floating chips**: pill-shaped white cards with shadow and a 28px circular colored icon. They slow-float vertically with a 6s `ease-in-out` keyframe. Each is positioned so ~85% of its width hangs off the side of the phone, ~15% overlaps onto it.
    - c1 (top-left, accent-colored icon): "Offer unlocked" with the active vertical's featured advertiser initials.
    - c2 (middle-right, purple icon): "Redemption tracked".
    - c3 (bottom-left, blue icon): "Order #<last 5 of order ID> attached".
  - Chips hide below 960px.

### 3. Opportunity

- Background `#FBF5EE`. Centered section head with overline "The opportunity".
- H2: "Everything you've built leads to this page. Don't stop now." (line break between the sentences).
- Lead paragraph below.
- 3-column stat grid (collapses to 1 column < 860px):
  - "~100% of customers see your order confirmation" — orange accent top border + orange unit symbol.
  - "10× engagement vs. display advertising" — purple accent.
  - "$0 earned from this surface at most ecommerce sites" — blue accent.
- Each card: white, 24px radius, 40px padding, 3px top color bar via `::before`, 1px hairline border, `--shadow-sm`, hovers up 2px with `--shadow-md`.
- 64px figure / 18px label / 14px footnote.
- Centered footnote below grid: "Industry benchmark: transaction-moment placement engagement vs. open-web display."

### 4. Customer Experience (journey)

- Background gradient white→soft. Centered section head: overline "Customer experience", H2 "From basket to redemption, in four taps.", lead "Offers appear in flow — never as a popup, never blocking the path to pay. Tap a category to see how the experience adapts."
- Centered tab pill identical in style to the hero tabs (active = orange).
- 4-column phone strip (collapses to 2×2 below 1100px, 1-up below 540px). Each column = one phone screen + a 1-2-3-4 step number + step title + step description.
- The four screens, in order:
  1. **Basket Review** — Merchant name overline, "Your basket" title, 3 line items with emoji thumb / name / price, subtotal/shipping/total rows, dark "Continue to payment" button.
  2. **Payment** — "Payment" title, "Payment method" section with Visa card showing "•••• 4242" inside an orange-bordered accent-soft card, "Ship to" section with name and address. Orange "Pay $XXX" button.
  3. **Confirmation + offers** — Green check banner ("Order confirmed", order ID, total), "Picked for you" label with hairline, 3 offer cards. The first is featured (orange border + tinted background + accent shadow). Each card: 32px square colored avatar with brand initials, offer title, description, → CTA. Footer caption: "Powered by Pulse Discover".
  4. **Redemption** — `🔒 sephora.com` style header, orange "Pulse Discover" tag + applied-text bar, hero card with emoji, product name, category, pricing rows showing Price / Offer (discount) / Total, orange "Buy now" button.
- All four screens swap content based on the active vertical tab. Vertical data table:

  | Vertical | Merchant | Order ID | Featured advertiser |
  |---|---|---|---|
  | Beauty | Lumen & Co. | LMN-48217 | Sephora |
  | Parenthood | Bluebell Baby | BBL-91482 | Lovevery |
  | Wellness | Stillpoint | STP-27331 | AG1 |
  | Fitness | Northbound Athletic | NBA-55094 | Whoop |

  Full vertical data (basket items, offers, redemption product/pricing) is in `source/phones.jsx` under `VERTICALS`. Copy verbatim — the PM and design have signed off on this copy.

### 5. The Product (pillars)

- Background `#F4F0FA` (pale lavender). Centered section head: overline "The product", H2 "On-brand offers for shoppers, extra income for you.", lead paragraph.
- 2×2 grid (1 column < 860px) of 4 pillar cards. Each card: white, 24px radius, 32px padding, hairline border.
  - Left: 44px circular badge with the number ("01"–"04"), accent-soft background, accent-colored numeral, weight 700.
  - Right: 22px semibold title + 16px muted body paragraph.
- The four pillars:
  1. **Contextually relevant offers** — Optimized for conversion based on basket, customer, category, and timing. Never generic, never recycled creative.
  2. **Pure financial upside** — You get paid a share of every redemption. Zero cost to you, zero cost to the customer. 100% margin.
  3. **You keep control** — Approve categories, block competitors, set frequency caps. Your brand, your rules — we just power the placement.
  4. **Zero interruption** — Drop-in components that respect your existing checkout flow. No popups, no redirects, no path-to-pay friction.

### 6. Commercial case

- Background `#1B1B1B` (near-black). White text. Soft orange radial glow at top-right via `::before`.
- Centered head: overline "Commercial case" (orange), H2 "Live in weeks. No money left on the table.", lead "Revenue share on every offer redeemed. 100% margin to you." (`rgba(255,255,255,0.65)`).
- 4-column grid (2 cols < 1100px, 1 col < 540px) of glass-style cards: `rgba(255,255,255,0.04)` background, `rgba(255,255,255,0.10)` border, 24px radius, 32px padding, `backdrop-filter: blur(10px)`.
- Hover: background → `0.07`, border → `rgba(255,140,35,0.4)`, lifts 2px.
- The four cards (label / figure / body):
  1. **Revenue retention** · **80–85%** · of every advertiser bounty. Paid monthly with detailed attribution by offer and category.
  2. **Time to revenue** · **2–4 wks** · from contract to live. SDK, server postback, or single-tag deployment — your choice.
  3. **Engineering effort** · **1 sprint** · to integrate. No checkout changes, no ongoing maintenance, no monthly platform fee.
  4. **Customer experience** · **Lift, not drag** · Confirmation flow stays intact. Offers appear after order details. Skippable in a single tap.
- Card label: 14px uppercase, tracking 0.1em, weight 600, `rgba(255,255,255,0.55)`.
- Card figure: 36px weight 800, color `--accent` (orange).

### 7. Next Steps (booking)

- Background `#FFF1E0` (soft peach). Centered head: overline "Next steps", H2 "Three weeks from here to live revenue.", lead "Pick a 30-minute discovery slot. We'll come prepared with a revenue model for your traffic."
- 2-column grid (stacks at 960px). Both columns are white panels with 32px radius, 32px padding, hairline border, `--shadow-sm`.

#### Left panel — Calendar + slots

- Panel head: "Pick a time" / "All times shown in your local timezone · 30 minutes".
- **Month nav**: current month/year on the left, prev/next 32px circular buttons on the right. Prev disabled when viewing current month. Next disabled past current month + 3.
- **Calendar grid**: 7-column grid with `Mon Tue Wed Thu Fri Sat Sun` headings (uppercase 11px tracking 0.08em muted-faint), then day cells with `aspect-ratio: 1`.
  - Empty leading cells are `visibility: hidden`.
  - Past dates, dates >60 days out, and dates with no slots (weekends Sat/Sun in this mock) are disabled — 40% opacity, no cursor.
  - Today: bold weight, with a 4px accent dot 6px from the bottom (`::after`).
  - Hover (non-disabled, non-selected): accent-soft background, accent-press text.
  - Selected: filled orange circle, white text, `--shadow-accent`. Today's dot turns white when selected.
- **Slots section** below: 20px top padding inside a 1px top hairline. Heading shows the long-format selected date on the left and the user's IANA timezone (from `Intl.DateTimeFormat().resolvedOptions().timeZone`) on the right.
- **Slot grid**: 3 columns, 8px gap, each cell 12×8 padded, 13px semibold, hairline border, 10px radius. Hover = orange border + orange text. Selected = filled orange + `--shadow-accent`.
- Empty states: "Select a date to see available 30-minute slots." (before any date is picked) and "No availability that day. Try another date." (weekend) — shown as muted dashed-border boxes.
- **Slot availability by weekday** (this is mock data — replace with your calendar feed):

  | Day | Slots |
  |---|---|
  | Mon | 9:00, 9:30, 10:30, 11:00, 14:00, 14:30, 15:00, 15:30, 16:30 |
  | Tue | 9:00, 10:00, 10:30, 11:00, 11:30, 14:00, 15:00, 15:30 |
  | Wed | 9:30, 10:00, 11:00, 13:30, 14:30, 15:00, 16:00, 16:30 |
  | Thu | 9:00, 9:30, 10:30, 11:30, 13:30, 14:00, 15:30, 16:00, 16:30 |
  | Fri | 9:00, 10:00, 10:30, 11:00, 13:30, 14:00 |
  | Sat / Sun | none |

#### Right panel — Form (or success state)

- Panel head: "Your details" / "A few quick details and we'll lock in the call."
- **Booking summary chip** at the top: orange-bordered accent-soft pill with a calendar icon in a 36px orange circle on the left. Shows "Discovery call · 30 min" overline + the selected date/time. While nothing is selected, the chip flips to a dashed muted-border state and reads "Pick a date and time on the left".
- **Fields**, vertically stacked with 20px gap:
  1. Two-up grid (collapses < 540px): **Full name** + **Work email**.
  2. **Company** (full width).
  3. **I'm a…** — segmented selector: three 1fr buttons "Merchant" / "Partner" / "Other". Selected = filled orange with `--shadow-accent`.
  4. **Ecommerce category** — `<select>` with custom chevron SVG arrow. Options: Beauty & cosmetics · Parenthood & baby · Wellness & nutrition · Fitness & athletic · Fashion & apparel · Food & beverage · Home & lifestyle · Pets · Electronics & gadgets · Other.
- All inputs/selects: 44px tall, 10px radius, 16px padding-x, 16px text. Focus state: orange border + 3px `rgba(255,140,35,0.18)` glow ring.
- Form labels: 11px uppercase, tracking 0.06em, weight 600, muted color, 6px gap above input.
- **Submit button**: full-width 52px pill, primary orange. Disabled state (gray) until all fields + a date + a slot are filled.
- Fine print under the submit: "By submitting, you agree we may email you to confirm the call. No marketing list."
- **Success state** (after submit): replaces the entire form area with a centered column — 64px orange circle with white check, "You're booked." headline (28px), body "We'll send a calendar invite to **<email>** for **<long date> at <slot>**. Reply to that email with anything you'd like us to prepare."
- Form submit handler currently just sets local state. **You need to wire it to your real booking system** (Cal.com / Chili Piper / HubSpot / etc.).

### 8. Footer

- 1px top hairline, white background.
- Single row: brand line (logo + `© Pulse iD · pulseid.com / discover`) on the left, two links on the right (`Privacy policy`, `Terms of service` — both currently `#` placeholders, replace with real URLs), and a "Confidential · Beta" meta label at the far right.

---

## Interactions & behavior summary

| Interaction | Behavior |
|---|---|
| Scroll past 12px | Nav gets a 1px bottom border |
| Hover on primary button | Background darkens to `--accent-hover`, lifts 1px, right-arrow icon slides 3px right |
| Click hero vertical tab | All phone content (basket, offers, order ID, redemption product) swaps. Animate with key prop / CSS transition. |
| Click Customer Experience vertical tab | Same as hero, applies to all 4 phones in the strip. |
| Click calendar date | Selects date, resets slot selection, renders slot grid for that weekday. Past/future-beyond-60-days/no-slot dates are disabled. |
| Click slot | Selects slot. Form summary chip updates to filled state. |
| Form submit | When date + slot + all fields are valid: replaces form panel with success state. Otherwise the submit button stays disabled. |
| Phone hover (stat / pillar / commercial / offer-type cards) | Lifts 2px, shadow upgrades from `--shadow-sm` to `--shadow-md`. |
| Floating hero chips | Continuous 6s vertical bob (±8px) via `@keyframes floaty` with `var(--ease-in-out)`. Each chip has a different `animation-delay` (–1s, –3s, –5s) so they're out of phase. |

### Responsive breakpoints

- **1100px**: Customer Experience phone strip → 2×2. Commercial cards → 2 columns.
- **960px**: Hero stacks (text above phone). Booking grid → 1 column (calendar on top, form below). Hero floating chips are hidden.
- **860px**: Nav side links collapse (currently we only have the demo CTA on the right, so nothing visible changes here). Opportunity stats and Product pillars → 1 column.
- **720px**: Nav padding tightens.
- **540px**: Phone strip → 1 column. Form two-up grid → stacked.

---

## State management

Everything is local React state — no global store. When you re-implement, this maps cleanly to whatever local-state mechanism your stack uses.

- `Hero`: `[active, setActive]` — which vertical the hero phone is showing (`'beauty' | 'parenthood' | 'wellness' | 'fitness'`).
- `Journey`: same.
- `Booking`: `selectedDate: Date | null`, `selectedSlot: string | null`, `form: { name, email, company, type, category }`, `submitted: boolean`.
- `Calendar`: `view: Date` (first-of-month of the month being shown).
- `Nav`: `scrolled: boolean` — whether to show the bottom hairline.

No data fetching is required for the page content. The only real network call you need to add is the form submit.

---

## Assets

All assets in `source/assets/`:

- `pulse-id-logo.svg` — Pulse iD wordmark + dot. Used in nav (26px tall) and footer (22px tall).
- `pulse-id-mark.png` — Square mark version (not currently used in the page; included in case you want a favicon).
- `tokens.css` — Reference dump of the full design-token set. **Don't ship as-is**; lift the values you need into your own token store.
- `fonts/` — Plus Jakarta Sans TTFs, weights 300–800. Self-host or replace with the Google Fonts CDN import.

No raster product imagery is used. Phone screens are entirely CSS + emoji-as-thumb. Replace the emoji thumbs with real product photography if/when we get it from pilot merchants.

---

## Files in this bundle

```
source/
  Pulse Discover Landing.html     ← Entry HTML, mounts the React tree
  app.jsx                          ← All top-level sections + Booking + Calendar
  phones.jsx                       ← VERTICALS data + the 4 phone screen components
  styles.css                       ← Page-level styles (sections, cards, calendar, form)
  tweaks-panel.jsx                 ← Design-time tweaks panel — STRIP when porting
  assets/
    tokens.css                     ← All design tokens (reference)
    pulse-id-logo.svg
    pulse-id-mark.png
    fonts/                         ← Plus Jakarta Sans
```

The simplest port order I'd suggest:
1. Lift the token values into your design system.
2. Stub out the section shells with semantic markup.
3. Build the phone component (it's the densest piece) — the same phone is reused 5 times across the page.
4. Build the calendar + booking form last, then wire to the real backend.

---

## Things to ask the PM before shipping

- Are the four illustrative merchant names (Lumen & Co., Bluebell Baby, Stillpoint, Northbound Athletic) OK for a public page, or should they be anonymized?
- Real advertiser brands appear in the phone mocks (Sephora, Lovevery, Glossier, Aesop, AG1, Calm, Erewhon, Whoop, Tracksmith, Strava, BabyList, Hatch). Get sign-off or replace with category-only labels.
- Booking system of record? (Cal.com, HubSpot, Chili Piper, custom?) — affects the form payload and the success-state copy.
- Privacy policy / Terms of service URLs.
- Which analytics to fire on the booking submit and on each vertical tab click.
