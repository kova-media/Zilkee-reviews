# ZilkeeReviews

A trust centre for Zilkee data recovery products. Next.js 15 (App Router),
React 19, TypeScript, Tailwind v4, shadcn-style primitives, Framer Motion.

> The `AGENTS.md` block emitted by `create-next-app` described Next 16 and
> pointed at `node_modules/next/dist/docs/`, which does not exist on the
> pinned Next 15 line. This file replaces it.

## Where content lives

**All editable content is in `/content` at the repo root**, imported via the
`@content/*` alias. Components contain layout and styling only.

```
/content
  types.ts        all content interfaces — the CMS contract
  company.ts      identity, contact, address, ownership disclosure
  navigation.ts   header nav + wordmark        footer.ts   footer links + copy
  seo.ts          titles, descriptions, OG/Twitter, share-card copy
  hero.ts         homepage hero                homepage.ts section headings, CTAs
  pages.ts        reviews + videos page intros contact.ts  contact page + form copy
  reviews.ts      review data + all review UI labels
  videos.ts       testimonial data + video UI labels
  faq.ts  metrics.ts  gallery.ts  products.ts  ui.ts (shared microcopy)
  legal/          privacy.ts, terms.ts, accessibility.ts (RichBlock[] prose)
```

Three rules keep this CMS-ready:

1. **Content modules export plain serialisable objects.** No functions, no
   JSX, no class names — nothing that could not survive a JSON round trip.
   Swapping a `const` for `await fetchFromCms()` should touch one module.
2. **Dynamic values use `{token}` substitution**, resolved by
   `src/lib/interpolate.ts`. Unknown tokens are left visible rather than
   blanked, so a typo shows up as `{typo}` instead of vanishing.
3. **Logic lives in `src/lib`, not in content.** `lib/reviews.ts` expands
   placeholder seeds and does search/filter/sort; `lib/metrics.ts` resolves
   metric tokens; `lib/seo.ts` shapes `PageSeo` into Next `Metadata`.

Long-form prose (the legal pages) is authored as `RichBlock[]` — a small
Portable-Text-like subset — and rendered by `src/components/rich-text.tsx`.

**Watch out:** a page-level `twitter` object *replaces* the root layout's
rather than merging, so `pageMetadata` sets `card` explicitly. Omitting it
silently downgrades the share card to the small `summary` form.

## The one rule that governs everything

**Nothing presented as fact may be invented.** This site's entire purpose is
to be checkable, so a single fabricated number undoes it.

The rule is enforced structurally, not by discipline:

- Every publishable record in `src/lib/types.ts` carries a `provenance`
  field: `supplied` | `placeholder` | `unverified`.
- `src/components/provenance.tsx` renders a visible marker for anything that
  is not `supplied`, in a violet used nowhere else in the palette.
- `src/lib/schema.ts` emits **only** `supplied` records into JSON-LD.
  Placeholder reviews are visible on the page and absent from the markup —
  fabricated review markup is both a trust problem and a manual-action risk.

When adding content, set `provenance` honestly. If a figure has no source,
use `value: null` and say why in `note`; the metric card renders "Not yet
published" rather than dropping the question.

## The review archive is imported, not authored

`content/data/reviews.json` holds 1,445 real Judge.me reviews. They were
imported by crawling Judge.me's **public** widget endpoint —
`api.judge.me/reviews/reviews_for_widget?shop_domain=www.zilkee.com&product_id=…`
— which needs no credentials. Two things about that endpoint matter:

1. It is **product-scoped**, so every product carrying reviews must be
   crawled (24 of the store's 74 products do).
2. It paginates to a **hard ceiling of 1000 records per sort order**. The
   flagship has 1027, so it is crawled newest-first *and* oldest-first
   (`sort_by=created_at&sort_dir=asc`) and the two sets unioned.

The importer lives outside the app; re-running it regenerates
`content/data/*.json` and `public/review-photos/`.

**The aggregate is computed, never stored.** `src/lib/reviews.ts` derives
the average, count and distribution from the array itself, so there is no
second copy of those numbers to drift.

**Provenance is now absence-based for reviews.** Imported records omit
`provenance` entirely — they are real by construction. Only an explicit
`placeholder`/`unverified` value flags content, which is still used for
genuinely unpublished figures (e.g. the years-in-business metric).

## Known constraints from the trust audit

These are deliberate, not oversights. See `../../zilkee-reputation/TRUST-ISSUES.md`.

- **Verified-purchase badges are data-driven.** 93 of the 1,445 imported
  reviews carry Judge.me's order-matched flag; the rest do not, and the
  summary panel says so explicitly rather than implying the absence means
  anything about authenticity. Never set `verifiedPurchase` by hand.
- **No return window is stated.** The storefront publishes 7 days on one page
  and 90 days on another, alongside a "lifetime" guarantee badge. The FAQ
  answer points at support instead of adding a fourth version.
- **No phone number.** `siteConfig.supportPhone` is `null`. The storefront
  advertises phone support that does not exist anywhere on it.
- **One product name.** `src/content/products.ts` fixes the canonical name;
  `retiredProductNames` keeps the old ones searchable only.

## Design tokens

Defined in `src/app/globals.css` under `@theme`, carried over from the
storefront so this site reads as part of the same family. Two corrections:

- Brand green `#40ac12` is 2.98:1 on white, so it is **fills only**. Text
  uses `--color-brand-ink` (`#2f7d0d`, 5.19:1); buttons are charcoal, which
  is what the storefront's own primary button already does.
- Stars carry a darker edge (`--color-star-edge`) so the shape clears the
  3:1 non-text contrast threshold.

## Layout note

The header is `fixed` and transparent over the hero, so `<main>` carries **no**
top padding. Every page's opening section provides its own clearance —
`PageHeader` does this for you; the homepage `Hero` does it inline.

## Commands

```bash
npm run dev        # dev server
npm run build      # production build
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
```
