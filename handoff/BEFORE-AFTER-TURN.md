# Before/after slider turn (preview only)

Do this in Build mode on `brettkmoore/jcecs-com-site`, on `preview/before-after` (created from `main` `d07c4da`). Preview only. Do not merge to `main`. Do not push `main`. Do not change DNS, `robots.txt`, `X-Robots-Tag`, or any noindex settings.

This is a TanStack Start site (routes in `src/routes/`, gallery in `src/components/portfolio-filter.tsx`). Do **not** add a Next.js route or `next/image`. Keep the stairs hero, the gallery WebPs and categories, and the static OG card.

When you are done, delete this `handoff/` folder **in the same commit** as the work. `npm run build` must pass. Push `preview/before-after` only. In your reply, list the files you changed, how you placed the slider, and the hidden demo URL.

## Component

Build a reusable, accessible, touch-friendly before/after comparison slider (for example `src/components/before-after-slider.tsx`).

Required behavior:

- Drag the handle with mouse, touch, and pen (use pointer events, not mouse-only).
- Click or tap anywhere on the image to jump the handle to that position.
- Keyboard: the handle is a focusable `role="slider"` with `aria-valuenow`, `aria-valuemin` (0), `aria-valuemax` (100), and an `aria-label` (for example “Reveal after photo”). It responds to Arrow keys (small step), PageUp/PageDown (larger step), Home (0, full before) and End (100, full after).
- Visible focus ring on the handle.
- Handle hit target at least 44×44px.
- Visible “Before” and “After” labels at 14px or larger (do not rely on color alone).
- Alt text on both images (from the pair data).
- Prevent page scroll **only** during a horizontal drag (`touch-action: pan-y` or equivalent). Vertical swipes must still scroll the page.
- Works from 320 to 1440px with no horizontal overflow.
- No CLS: set width, height, and `aspect-ratio` from the pair’s intrinsic sizes (or a consistent ratio that matches the images).
- Lazy-load both images with `srcset` / `sizes` in the same pattern as gallery thumbs (`thumbSrcSet` / `src/generated/thumbs.json` in `portfolio-filter.tsx`). If a file has no 640w/1280w variant, still set width/height and `sizes`, and do not invent a Satori or `next/image` route.
- Respect `prefers-reduced-motion`: no decorative animation of the handle or clip; snaps are fine.
- No “DRAFT FOR REVIEW” or similar badge.

## Data

Pairs come from a typed data file, for example `src/data/before-after.ts`.

Leave that file **empty of real pairs**. Brett has not confirmed any client before/after photos. Do not wire in Cindy’s or any other client photos. A typed `BeforeAfterPair` (id, category, before/after `src` + `alt` + width/height, optional title) and `export const beforeAfterPairs: BeforeAfterPair[] = [];` is enough.

When `beforeAfterPairs` is empty, the public remodel sections and the gallery show **nothing new** — no empty heading, no empty strip, no “coming soon.”

## Placement (recommended)

Do **not** put the first version inside the existing lightbox. The lightbox already uses horizontal swipe for previous/next, so a drag slider there would fight those gestures.

Do **not** add a new “Before & After” filter chip yet. With an empty data file that chip would be a dead tab.

**Do this:** render a “Before & After” strip or section **above the existing photo grid** when the current gallery filter is a remodel category (`kitchens`, `bathrooms`, `indoor`, `outdoor-kitchens`) and the data file has one or more pairs for that category. Hook it through `PortfolioFilter`, which is already used on `/jc-gallery` (filter via search) and on `/remodeling-and-renovations` (`initial="kitchens"`), so both the gallery remodel views and the remodel page pick it up without a second copy. You may also show matching pairs on `/dream-bathroom` if you wire bathrooms there; only if it stays hidden when the data file is empty.

If you choose a different placement, say why, but keep the empty-data rule and do not invent a new public category.

## Hidden demo route

Reviewers need to see the slider work while the data file stays empty. Add a **demo only** on a hidden noindex route, for example `/before-after-demo`:

- Unlinked: not in the header, footer, or any in-page navigation.
- Not in a sitemap (the site has no public sitemap today; do not add this URL to one).
- The route `head()` must include `{ name: "robots", content: "noindex, nofollow" }` even though the whole site is already noindex.
- Use two **existing** site images (for example two kitchen WebPs already in the repo) only to exercise the control. Label the page clearly as a component demo, not a client before/after. Do **not** put that demo pair in `src/data/before-after.ts`.
- Use `pageMeta` (and the existing `siteUrl` constant) for title / OG tags, or equivalent root head tags. Keep noindex.

## House rules

- Keep noindex exactly as it is on the rest of the site (`robots` meta, `public/robots.txt`, `vercel.json` `X-Robots-Tag`).
- No “DRAFT FOR REVIEW”, “needs review”, or any similar badge or label on any page, including the demo.
- No Brett phone number anywhere. The existing JC Enterprises business number on the site stays.
- No DNS, domain, or GoDaddy changes.
- `npm run build` must pass.
- Delete this `handoff/` folder in the same commit as the fixes.
- Commit and push `preview/before-after` only. Never merge or touch `main`.

Production (leave it alone): `https://jcecs-com.vercel.app`, `dpl_DUB2qymV9yu6MnLf1uFdMPb1AY1K`, `main` `d07c4da`.
