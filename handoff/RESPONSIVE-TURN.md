# Responsive and social-card turn (preview only)

Do this work in Build mode on `brettkmoore/jcecs-com-site`, on `preview/responsive` (created from `main` `8804565`). This branch is a preview only. Do not merge to `main`. Do not push `main`. Do not change DNS, `robots.txt`, `X-Robots-Tag`, or any noindex settings.

This is a TanStack Start site (routes in `src/routes/`, root head in `src/routes/__root.tsx`). Do **not** add a Next.js `opengraph-image` route, Satori, or `next/image`. Use static files and native `<img>` / `<head>` tags.

Keep all current content, the gallery WebPs (do not delete any), the Decks and Outdoor Kitchens categories, the stairs hero (`hero-estate-stairs-2560.webp` / `hero-estate-stairs-1280.webp` with the existing srcset), and the existing `.stage-copy` gradient (you may keep or slightly strengthen it; do not bake an overlay into the hero image).

## Baseline (live production, 3 Dec 2026, `https://jcecs-com.vercel.app`, `main` `8804565`)

Tested in headless Chrome at 320, 375, 390, 414, 768, 1024 and 1440px. No `scrollWidth > clientWidth` on any route in the app (there is no sitemap.xml; robots disallows all). Console was clean.

Lighthouse mobile (all categories):

| Page | Perf | A11y | BP | SEO |
|---|---|---|---|---|
| `/` | 0.98 | 0.97 | 1.00 | 0.66 |
| `/jc-gallery` | 0.89 | 0.97 | 1.00 | 0.66 |
| `/contact-us` | 0.92 | 0.96 | 1.00 | 0.66 |

SEO 0.66 is `is-crawlable`: the page is blocked from indexing. **Keep that.** Do not remove noindex to raise the SEO score.

Main opportunities: gallery network payload ~20 MB and LCP 3.4s (images not lazy-loaded); homepage “improve image delivery” ~2.6 MB; unsized images (no width/height); render-blocking CSS/fonts; brass eyebrow contrast 4.2:1 (needs 4.5:1); missing `<main>` landmark and footer `h3` heading-order on inner pages.

## Per-issue fixes

### 1. Tap targets under 44×44px — `src/styles.css`, `src/components/site-frame.tsx`, `src/components/portfolio-filter.tsx`

| Selector / component | Problem (measured) | Desired result |
|---|---|---|
| `.nav-toggle` | 68×33px | `min-height` and `min-width` 44px, comfortable padding |
| `.header-phone` / Call | visually tight next to Menu | keep at least 44px tall |
| `.brand` | hit area ~148×12px (logo is a 50px-tall asset scaled down) | pad the link to `min-height: 44px`; keep the mark visually the same |
| `.filters button` | 40px tall, 12px type | `min-height: 44px`, typography 14–16px; chips can wrap |
| `.lightbox button.close`, `.lightbox button.nav` | 40px tall | `min-height: 44px` (and 44px min width where they are icon-like) |
| `.text-link` | ~18–22px tall | padding or `min-height: 44px` |
| `#footer a` | ~21px tall | line-height/padding so the tap area is 44px |
| `#top-menu a` (mobile) | `padding: 12px 0` | at least 44px tall |

### 2. No horizontal scroll, 320–1440px — `src/styles.css`

None was found at 320–1440 on current routes, including `/jc-gallery` filters. Keep it that way. After your CSS changes, re-check 320, 375, 390, 768, 1024 and 1440. Watch long words, the 10 filter chips, the logo, `.header-end`, and any `min-width` (e.g. `.stage .btn` already drops `min-width` under 900px). Avoid `100vw` if it includes a scrollbar.

### 3. Fluid type — `src/styles.css` (`.stage-copy h1`, `.page-banner h1`, `#container h1`)

At 320px the homepage hero headline is a fixed `42px` / `line-height: 44.1px` and wraps to **4 lines**. At 375–414 it is 3 lines and feels tight. At 768 it is still stuck at `42px` (the `clamp(40px, 4.6vw, 68px)` is overridden in the 900px query).

- Replace the mobile override `font-size: 42px` with a `clamp()` so the headline fits a 320–414px screen in two or three comfortable lines, with `line-height` around 1.15, and still scales up on large screens (existing 68px max is fine).
- Do the same for `.page-banner h1` / `#container h1` so “Selected work” and other banners are not a hard 42–48px on a 320px phone.
- Body copy must stay **16px or larger**. Root is already 17px; bump `#top-menu a` (15px), footer body (currently 13px in `.copy`), and form `label` text (12px) to at least 16px for readable content. Eyebrows may stay smaller, but see contrast below.
- Submit button `.send` is 44px tall but 13px type — make the label 16px.

### 4. Hamburger menu — `src/components/site-frame.tsx`, `src/styles.css`

What already works: `aria-expanded` toggles, Menu/Close label, the panel opens, Services children are visible in the open mobile menu, it closes on the toggle and on route change (`setOpen(false)` on links).

Still fix:

- Add `aria-controls="top-menu"` on `.nav-toggle` and `id="top-menu"` is already on the nav (keep it).
- Focus handling: on open, move focus into the menu (first link or the nav); on close (toggle, Escape, or route change), return focus to the toggle.
- Close on Escape.
- Prevent background scroll while the menu is open (e.g. lock `body`).
- Optional but useful: a click-outside or a full-bleed dimmed backdrop.

Desktop: Services already opens on hover and `:focus-within`. Keep keyboard access.

### 5. Lightbox on touch — `src/components/portfolio-filter.tsx`, `src/styles.css`

Open, Close, Previous and Next already work with clicks; the image uses `object-fit: contain` and did not overflow the viewport. Missing or weak:

- No swipe handlers. Add touch swipe left/right to go next/prev, and do not close the lightbox when the swipe starts on the image.
- Keyboard: Escape closes, arrow keys go next/prev. Put `role="dialog"` and `aria-modal="true"` on `.lightbox`, and move focus into it while open.
- Give Close an explicit `onClick` that calls `setOpen(null)` and `stopPropagation` (today it only works because the click bubbles to the backdrop).
- Raise the button size to 44px. On phones, keep prev/next at the bottom but don’t let them cover the photo; give the image more of the viewport height than it has now (at 390px the photo was only ~358×202 in a tall screen).
- `.lightbox` is `z-index: 80` (header is 40). Keep it above the header so Call/Menu are not tappable through the overlay.

### 6. Gallery grid — `src/styles.css` (`.grid`, not `.gallery-grid` for the main portfolio)

Under 900px, `.grid` is forced to **1 column**, so 768px is a single 280px-tall column of 138 thumbs. At 1024 and 1440 it is 3 columns.

Desired: 1 column on the smallest phones, **2 columns from ~600–900px**, 3 at 1024, 3 or 4 at 1440. Keep the 12–18px gap. Filter chips should wrap without overflowing; 44px tall as above.

Do not remove categories or images.

### 7. Images, srcset, lazy-load, hero priority — `src/routes/index.tsx`, `src/components/portfolio-filter.tsx`, banners, `src/styles.css`

This is not Next.js. Do not introduce `next/image`.

- Hero already has `srcset` (1280w / 2560w) and `sizes="100vw"`. Add `fetchPriority="high"`, a matching `<link rel="preload" as="image">` in the homepage head (with imagesrcset/imagesizes if the head API allows), and explicit `width` and `height` (2560×1707 for the 2560 file, or the rendered aspect) to stop CLS. Do not lazy-load the hero.
- Below-the-fold homepage images, every gallery thumb, and page banners that are not the first viewport image: `loading="lazy"` and `decoding="async"`. Add `width`/`height` (even if CSS sets height) and a `sizes` attribute, e.g. gallery thumbs `(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw`.
- Many thumbs are served at 2000px for a ~340–387px slot (Fanning kitchen 2000×1316 is ~5–6× display width). You do not need to regenerate every WebP in this turn, but do not invent a Satori route. If you add extra srcset widths, keep the existing files and only add derivatives when cheap. The important fix is correct `sizes`, lazy-loading, and width/height.
- Logo: the 600×50 wordmark is shown around 196×16. Fine to keep one file; size the `<img>` with width/height and a padded 44px hit area.

### 8. Forms — `src/components/inquiry-form.tsx`, `src/styles.css` (`.contact input/textarea`, `label`, `.send`)

Inputs and textareas are already `font-size: 16px` (good — keep this so iOS does not zoom). Labels are 12px; make them 16px and associated (`htmlFor` / `id`, they already wrap the control). Submit is 44px tall; set its type to 16px as well.

### 9. Footer layout — `src/styles.css` `#footer`, `src/components/site-frame.tsx`

One column under 900px already, three on desktop. Keep that. Fix tap targets and body type (see above). Optional: wrap the page body (everything between header and footer) in `<main>` so inner pages have a main landmark. Footer `h3` (“Visit”, “Pages”) currently follows a page `h1` with no `h2` — use `h2` styled like the current `h3`, or add an `aria`/CSS-only fix, so heading order is valid.

### 10. Contrast — `src/styles.css` `.eyebrow`

Lighthouse: `.eyebrow` brass `#8c6d38` on `#f3efe8` is 4.2:1 at 12px. Darken the brass on light sections (or bump weight/size) to at least 4.5:1. Do not change the cream-on-dark hero eyebrow if it already passes.

### 11. Social share card (static file, already in this branch)

A static OG image is already committed on this branch:

`public/og/jcecs-og-1200x630.jpg`

It is 1200×630, JPEG, under 300 KB, cropped from the stairs hero source `outdoor-spaces-001-5616x3744.jpg`, with the JC Enterprises gold wordmark and the tagline “Seattle’s premier home builder and remodeler since 1984” over a subtle dark gradient. **Do not replace it with a Satori / `opengraph-image` route.** Do not delete or regenerate it unless you must fix a clear defect; if you do, keep 1200×630 JPEG under 300 KB.

Add a single site URL constant, for example in `src/lib/site.ts`:

```ts
export const siteUrl = "https://jcecs-com.vercel.app";
```

Use that constant everywhere you build absolute URLs for social tags, so it can later become `https://jcecs.com` in one place. Use it as the metadata base.

In `src/routes/__root.tsx` `head()` (root layout), add:

- `og:title`, `og:description` (reuse the existing title and description)
- `og:url` — `${siteUrl}` (or `${siteUrl}/`)
- `og:image` — `${siteUrl}/og/jcecs-og-1200x630.jpg` (must be absolute)
- `og:image:width` `1200`, `og:image:height` `630`, `og:image:alt` (describe the stairs / formal entry of the finished custom home)
- `og:type` `website`, `og:site_name` `JC Enterprises`
- `twitter:card` `summary_large_image`
- `twitter:title`, `twitter:description`, `twitter:image` (absolute, same image)

On key pages (homepage, `/jc-gallery`, `/contact-us`, and any other page that already sets a custom title), override `og:title`, `og:description`, and `og:url` so they match that page. Keep the same image unless a page already has a better one.

TanStack Start head meta uses `{ name }` or `{ property, content }` — use `property` for `og:*` tags. Do not use Next.js `metadata` / `generateMetadata`.

**Keep noindex as it is today.** Root already has `{ name: "robots", content: "noindex, nofollow" }`. `public/robots.txt` and `vercel.json` `X-Robots-Tag` stay exactly as they are.

## House rules

- No “DRAFT FOR REVIEW”, “needs review”, or any similar badge or label on any page.
- No Brett phone number anywhere.
- No DNS, domain, or GoDaddy changes.
- `npm run build` must pass.
- Delete this `handoff/` folder after you have executed it.
- Commit on `preview/responsive` and push this preview branch only. Never merge or touch `main`.
- In your reply, list what you changed (files and behavior).

Rollback if anyone should need it: production is `dpl_qFsnELLvLj6D86vcu5qyxaA7YyjP` (`main` `8804565`). You should not be deploying production.
