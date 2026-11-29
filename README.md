# Cafe website template

A starter for cafe, coffee shop and bakery websites — menu, cafe pages, event bookings,
events and a loyalty programme. Built with Next.js 14 (App Router), TypeScript,
Tailwind and Framer Motion. Vercel-ready.

It ships filled with demo content for a fictional two-cafe business,
**Corner House** (Corner House Bakery and Corner House Kitchen), so every page
looks finished from the first `npm run dev`. All of it is meant to be replaced:
see the [rebranding checklist](#rebranding-checklist).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm test           # unit and data-integrity tests (Vitest)
npm run placeholders  # regenerate the placeholder artwork
```

CI runs lint, typecheck, tests and a production build on every push to `main`
and on pull requests — see [`.github/workflows/ci.yml`](.github/workflows/ci.yml).

> Don't run `npm run build` while `npm run dev` is running: both write to
> `.next/`, and the dev server's CSS chunks get clobbered.

## Rebranding checklist

Content lives in `src/data/`, so most of a rebrand is editing data, not
components. Work through it in this order:

1. **[`src/data/site.ts`](src/data/site.ts):** name, tagline, description,
   live URL, year established, currency, locale, time zone, contact email,
   WhatsApp number, social links and price range. The `brand` block sets the
   words the pages use: the kind of place ("cafe"), the hero line, the
   loyalty programme's name and the search keywords.
2. **[`src/data/cafes.ts`](src/data/cafes.ts):** one entry per location:
   name, address, phone, opening hours, page copy and gallery. Rename the ids
   in the `CafeId` union to match, then update the tests in
   `src/data/cafes.test.ts` that pin the demo names, phones and addresses.
3. **[`src/data/menu.ts`](src/data/menu.ts):** categories and items. A price of
   `0` shows as "price on request".
4. **[`src/data/events.ts`](src/data/events.ts),
   [`src/data/event-packages.ts`](src/data/event-packages.ts) and
   [`src/data/loyalty.ts`](src/data/loyalty.ts):** fill them in, or switch the
   sections off (see [Switching sections off](#switching-sections-off)).
5. **Story copy** in [`src/app/about/page.tsx`](src/app/about/page.tsx),
   [`src/components/home/Hero.tsx`](src/components/home/Hero.tsx) and
   [`src/components/home/StoryTeaser.tsx`](src/components/home/StoryTeaser.tsx).
   These are written as prose in the components.
6. **Colours and fonts:** see [Design system](#design-system).
7. **Photos:** drop real images into `public/images/` (see
   [Placeholder artwork](#placeholder-artwork)).

Run `npm test` after each step: the data-integrity tests catch missing images,
empty menu sections, bad phone formats and similar slips.

## What's here

| Route | What it does |
| --- | --- |
| `/` | Hero, story teaser, featured items, Instagram grid, events, loyalty, location |
| `/cafes` | All the cafes; each pane links to the cafe's page |
| `/cafes/bakery`, `/cafes/kitchen` | One page per cafe: hero, story, highlights, address, hours and map, photo gallery with full-size viewer, link to the other cafe |
| `/menu` | Categories and items — search, category tabs, tag filters, grid/list toggle, detail modal |
| `/reservations` | Event booking request: date, number of pax, 1–4 consecutive one-hour time slots, guest details, occasion and cafe (`?cafe=kitchen` preselects one) |
| `/reservations/confirmation` | Booking reference and summary; sends the request on WhatsApp once a number is set, otherwise asks the guest to call |
| `/events` | Upcoming list + month calendar, tap a day for what's on; then a private-events section per cafe (price per pax, group size, duration, what's included, extras, photo gallery) from [`src/data/event-packages.ts`](src/data/event-packages.ts) |
| `/events/[slug]` | Event detail, inclusions, seats remaining, booking CTA |
| `/loyalty` | The loyalty programme (named in `site.brand.loyaltyName`) — how points work, tiers, rewards ladder, sign-up |
| `/loyalty/dashboard` | Points ring, tier progress, rewards, visit history |
| `/about`, `/contact` | Story and timeline; address, map, hours, socials |

## Design system

Tokens live in one place: [`src/app/globals.css`](src/app/globals.css) declares the
palette as CSS variables, and [`tailwind.config.ts`](tailwind.config.ts) maps them
onto Tailwind colours. Change a hex there and the whole site follows.

The demo palette: a warm cream canvas, terracotta as the brand colour, slate blue
for borders and quieter accents, and charcoal ink.

| Token | Value | Use |
| --- | --- | --- |
| `canvas` | `#F5F0E8` | page base (`canvas-deep` `#EAE2D5` for section washes) |
| `paper` | `#FFFCF7` | card faces, and light text on dark surfaces |
| `primary` | `#A3462A` | brand colour — buttons, prices, active states (`primary-soft` `#F6DDD0` for tints, `primary-deep` `#8A3920` for emphasis) |
| `primary-bright` | `#D16A43` | the brighter terracotta; decorative fills only |
| `secondary` | `#8496A3` | hairlines, borders, quieter accents (`secondary-deep` `#405566` for text, `secondary-soft` `#DDE4E9` for tints) |
| `ink` | `#22262B` | body text, footer (`ink-soft` `#545B64` for muted copy) |

Three splits, each because one token cannot cover both jobs:

- **`canvas` / `paper`** — the page base can be re-tinted without dragging the
  footer's light text along with it.
- **`primary` / `primary-bright`** — the bright terracotta carries paper text at
  only 3.1:1, fine for a badge or icon but not for button text. `primary` is the
  darker tone that reaches 5.9:1 on buttons and still works as text on canvas (5.3:1).
- **`secondary` / `secondary-deep`** — plain `secondary` suits hairlines and text
  on the dark ink surfaces (5.0:1); on canvas, text needs the deep tone (6.8:1).

Playfair Display for headings, Lato for body, both via `next/font`. Shared pieces:
`Button`/`ButtonLink`, `SectionDivider`, `PageHeader`, `Reveal`, `Field`, `Tag`,
`MenuCard`, `EventCard`. Recurring motifs — `.plate` cards, `.scallop-top`
scalloped edges, line-art icon dividers (cup, mug, croissant, cake, sparkle) —
are components or utility classes, not one-offs.

Primary buttons are paper-on-terracotta. `primary` is a deep tone, so dark text
on it would fail contrast; keep light text on brand-coloured fills.

## Content and data

All content is mock data shaped like a CMS response, so swapping in
Sanity/Contentful means replacing the exports, not the components:

- [`src/data/site.ts`](src/data/site.ts) — brand name and wording, area, email, socials, currency
- [`src/data/cafes.ts`](src/data/cafes.ts) — each cafe's address, phone, opening hours, page copy and gallery
- [`src/data/event-packages.ts`](src/data/event-packages.ts) — private-event packages per cafe
- [`src/data/menu.ts`](src/data/menu.ts) — categories, items, menu tags
- [`src/data/events.ts`](src/data/events.ts) — events with dates, capacity, pricing
- [`src/data/loyalty.ts`](src/data/loyalty.ts) — tiers, rewards, points rules

**Everything in these files is invented demo content**, including the
addresses and phone numbers (`Jalan Contoh`, `03-0000 000x`). Prices are in
`site.currency`, MYR by default.

## Switching sections off

Events and the loyalty programme both make promises to customers. If a
business doesn't run them, either can be turned off in one line in
[`src/data/site.ts`](src/data/site.ts):

```ts
features: {
  events: true,   // false hides the events pages
  loyalty: true,  // false hides the loyalty programme
},
```

Switching one off removes its pages (they return 404), its navigation and footer
links, its home-page section, its sitemap entries, and any cross-links to it
from other pages.

## Dates and time zones

Whether an event is upcoming is decided in the cafe's time zone
(`site.timeZone`, `Asia/Kuala_Lumpur`) via `cafeToday()` — not the server's,
which on Vercel is UTC, eight hours behind. The home page, events pages and
sitemap regenerate hourly (`revalidate = 3600`), so a past event stops being
advertised within the hour without a redeploy. Past event pages stay reachable
by URL, since they may be linked from social media, but show as finished and
can no longer be booked.

The demo events are dated February–April 2027. Once those dates pass, the
events list empties itself; replace them with real dates.

## Placeholder artwork

`public/images/*.svg` is generated by
[`scripts/generate-placeholders.mjs`](scripts/generate-placeholders.mjs) — flat,
geometric overhead food and drink scenes and simple cafe interiors in the brand
palette, deterministic so
re-running produces identical files. To use a real photo, add the `.jpg`/`.webp`
at the same aspect ratio and point the matching path in `src/data/` (or the
component) at it. Once the SVGs are gone you can remove `dangerouslyAllowSVG`
from `next.config.mjs`.

Each SVG starts with an `<?xml …?>` declaration. Keep it if you hand-edit or
add SVGs: without it (and without `sharp` installed), `next/image` rejects the
file as "not a valid image" and the picture is blank.

## Booking requests

Booking requests reach the cafe as a pre-filled **WhatsApp message** to its
own number — no backend and no paid service, and it lands on the phone the cafe
already answers. Turn it on with one value in [`src/data/site.ts`](src/data/site.ts):

```ts
contact: {
  whatsapp: '60123456789', // digits only, with country code
}
```

**While `whatsapp` is empty (the shipped default), nothing is sent.** The
confirmation screens say so plainly and ask the guest to call instead — they
never claim an event is booked. Once a number is set, the
final step becomes a "Send on WhatsApp" button and shows the exact message the
cafe will get. Either way, nothing is confirmed until the cafe replies.

The message text is built in [`src/lib/handoff.ts`](src/lib/handoff.ts) and
covered by tests. It deliberately leaves out the guest's email, since the
message goes to a shared phone.

**No online ordering.** The site does not take orders, pickup or delivery — the
menu is for browsing. Old `/order` links redirect to `/menu` (see
`next.config.mjs`).

## What is still mocked

- **Availability** — time slots on the booking form come from opening hours
  only ([`src/lib/availability.ts`](src/lib/availability.ts)); the cafe confirms
  every date itself.
- **Loyalty** — membership and points live in the guest's browser only; there is
  no account behind them. The pages say so, and the whole section can be
  switched off (see above).
- **Which cafe serves what** — items served at both cafes leave `availableAt`
  out and are labelled "Both cafes". Mark an item served at one cafe with
  `availableAt: ['bakery']` or `availableAt: ['kitchen']` in
  [`src/data/menu.ts`](src/data/menu.ts) (the demo does this for pastries and
  mains); the card label, detail view and the menu's cafe picker all follow.

## Accessibility and SEO

Keyboard-navigable forms with labels, hints and `role="alert"` errors; a visible
slate-blue focus ring; skip link; `prefers-reduced-motion` honoured globally and in
Framer Motion.

**Contrast.** Every foreground/background pair in the palette clears WCAG AA.
Body text is 13.4:1 on canvas and 14.9:1 on cards; the tightest pairs are
`primary` as text on the `canvas-deep` section wash (4.7:1) and `secondary` on
the ink footer (5.0:1). Re-check the numbers if you retune a token.

Per-page metadata and Open Graph tags, a generated OG share card
([`src/app/opengraph-image.tsx`](src/app/opengraph-image.tsx)), `sitemap.xml`,
`robots.txt`, and structured data — `CafeOrCoffeeShop`, `Menu` and per-event
`Event` schema in [`src/lib/schema.tsx`](src/lib/schema.tsx).
