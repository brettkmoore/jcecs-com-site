# Responsive follow-up (preview only) — OG first HTML and leftovers

Do this in Build mode on `brettkmoore/jcecs-com-site`, on `preview/responsive` (current tip `f214655`). Preview only. Do not merge to `main`. Do not push `main`. Do not change DNS, `robots.txt`, `X-Robots-Tag`, or any noindex settings.

This is a TanStack Start site. Do **not** add a Next.js `opengraph-image` route, Satori, or `next/image`. Do not “fix” missing tags with a client-only `useEffect` that mutates `document.head`. Social crawlers read the first HTML and do not run JS.

Keep the stairs hero, the gradient, all gallery WebPs and categories, and the static card at `public/og/jcecs-og-1200x630.jpg`. Do not regenerate that card unless you must fix a clear defect; if you do, keep 1200×630 JPEG under 300 KB.

When you are done, delete this `handoff/` folder **in the same commit** as the fixes. `npm run build` must pass. Push `preview/responsive` only. In your reply, list the files you changed and that a raw (no-JS) curl of each key route now contains exactly one of each required tag.

## (a) Full OG and Twitter tags in the server-rendered first HTML

A raw curl of the preview HTML (no JavaScript) is missing most share tags. After hydration they appear, and there are two `og:title` values. Scrapers that do not run JS will not see the card.

**What a no-JS curl of `/` shows today**

- Present: `twitter:card` = `summary_large_image`; `og:title` = `JC Enterprises Construction`; `og:image:alt` (the stairs alt); the document `<title>` and `name="description"`; `robots` = `noindex, nofollow`.
- Missing: `og:description`, `og:url`, `og:type`, `og:site_name`, `og:image`, `og:image:width`, `og:image:height`, `twitter:title`, `twitter:description`, `twitter:image`.
- After JS: those tags appear (image and url use `https://jcecs-com.vercel.app/...`), plus a **second** `og:title` (the real page title). That first “JC Enterprises Construction” title must go.

**Root cause (already in this repo — fix it here, not in the page components alone)**

`src/routes/__root.tsx` and `pageMeta()` in `src/lib/site.ts` already emit the full tag set. The Grok PWA HTML injector then strips them and writes a shorter set:

- `scripts/grok-pwa-shared.mjs` → `injectGrokPwaHead` → `stripShareMetaTags` deletes every tag whose `property`/`name` is in `SHARE_META_KEYS` (`og:title`, `og:description`, `og:image`, `og:image:width`, `og:image:height`, `og:type`, `og:url`, `og:site_name`, `twitter:card`, `twitter:title`, `twitter:image`, `twitter:description`, …). `og:image:alt` is not in that set, which is why it survived.
- `grokOgHeadTags` then injects only `twitter:card` and `og:title` on this preview. `resolvePublicHost` / `publicAppHost` return an empty host for `*.vercel.app`, so it never writes `og:image` on Vercel.
- `resolveOgTitle` prefers `src/lib/og/site.json` `"title": "JC Enterprises Construction"` over the document `<title>`, which is the injected duplicate title.

**Required first-HTML tags, on every route, exactly one of each**

- `og:title`, `og:description`, `og:url` (page URL from the `siteUrl` constant)
- `og:type` = `website`, `og:site_name` = `JC Enterprises`
- `og:image` = the absolute URL `https://jcecs-com.vercel.app/og/jcecs-og-1200x630.jpg` (from `ogImage` / `siteUrl` in `src/lib/site.ts`; do not point this at the preview hostname or at `/og.jpg`)
- `og:image:width` = `1200`, `og:image:height` = `630`, `og:image:alt` (existing stairs / formal-entry alt)
- `twitter:card` = `summary_large_image`
- `twitter:title`, `twitter:description`, `twitter:image` (same absolute image URL)

Use the existing `siteUrl` constant (`https://jcecs-com.vercel.app` for now, one place to change later to `https://jcecs.com`). Homepage, `/jc-gallery`, `/contact-us`, and other routes that already call `pageMeta()` should keep a page-specific title, description, and `og:url`. There must be exactly one `og:title` and one of every other tag above — no leftover “JC Enterprises Construction” title from `site.json` or the injector.

**How to fix it**

Change the SSR / head pipeline, not a client patch. Practical path:

1. Stop the injector from dropping the app’s share tags, **or** have `grokOgHeadTags` re-emit the full set above (including `og:url`, `og:type`, `og:site_name`, `og:image:alt`, and the Twitter tags) using `siteUrl` / the document title, not a Vercel request host.
2. Teach card resolution about `public/og/jcecs-og-1200x630.jpg` if the injector is what writes `og:image`, but the **absolute URL must stay** `https://jcecs-com.vercel.app/og/jcecs-og-1200x630.jpg` (the production file 404s until merge; that is expected and is not a reason to use the preview host).
3. Remove or stop using `src/lib/og/site.json` `"title": "JC Enterprises Construction"` so it cannot win over the page title. Do not leave two `og:title` tags.
4. Keep `name="robots" content="noindex, nofollow"`. Do not disable the PWA plugin wholesale; keep existing plugin tests passing, or update them if this behavior change requires it.

Verify with **curl, no browser JS**, on `/`, `/jc-gallery`, and `/contact-us` (and ideally every route): every required tag is present once, `og:image` / `twitter:image` are that absolute JPEG URL, and “JC Enterprises Construction” is not an `og:title`.

## (b) Leftovers from the last audit

### Type under 14px — `src/styles.css`

No UI label may stay under 14px. These still are:

| Selector | Current |
|---|---|
| `.nav-toggle` | 12px |
| `.btn` (and header / hero / ghost buttons) | 13px |
| `.eyebrow` | 12px |
| `.proof span` | 12px |
| `.tile small` | 13px |
| `.grid .cap` | 12px |

`.filters button` is already 14px. Body copy, forms, footer, and nav links are already 16px+. Bump every UI label above to **at least 14px**. Recheck the CSS for any other `font-size` under 14px.

### 44×44 ‘Work’ and desktop ‘Home’ — `src/styles.css`, `src/components/site-frame.tsx`

`#footer a` and `#top-menu > ul > li > a` already have `min-height: 44px`, but the hit width shrinks to the word: footer/nav “Work” is 40×44 (38×44 in the 1440 header), desktop “Home” is 43×44. Give those links `min-width: 44px` as well (padding / inline-flex is fine). The inline homepage sentence link “Maintenance” can stay an inline text link.

### Mobile menu body-scroll lock — `src/components/site-frame.tsx`, `src/styles.css`

The toggle already adds/removes `body.menu-open`, and `body.menu-open { overflow: hidden; }` already exists. Confirm it actually locks background scroll on the open hamburger (including iOS: you may also need `overflow: hidden` on `html`, or a short-lived `position: fixed` on `body` with scroll restoration). Restore overflow and scroll position on close, Escape, route change, and the cleanup effect. Do not leave the page permanently locked.

### Gallery thumb `srcset` / `sizes` — `src/components/portfolio-filter.tsx`

Thumbs already have `sizes`, `loading="lazy"`, and width/height, but no `srcset`. Many files are 1024–2000px in a ~340–387px slot. Add a real `srcset` (and keep the existing `sizes`). Generate smaller widths if needed (for example ~640w and ~1280w derivatives next to the current files). Do not delete any existing gallery WebPs. Do not introduce Satori or `next/image`.

### Lighthouse `image-aspect-ratio` — thumbs and other `object-fit: cover` images

Lighthouse best-practices is 96 because declared `width={1600} height={1067}` does not match the rendered box (`.grid img { width: 100%; height: 280px; object-fit: cover; }`). Make the declared dimensions match the rendered crop, **or** size the box with an `aspect-ratio` that matches the intrinsic/declared size and use `object-fit` inside that box (so the element’s aspect equals the declared aspect). Apply the same idea to other cover-cropped images that fail the audit if they show up. Recheck with Lighthouse mobile on `/`, `/jc-gallery`, and `/contact-us`.

## (c) House rules

- Keep noindex exactly as it is (`robots` meta, `public/robots.txt`, `vercel.json` `X-Robots-Tag`).
- No “DRAFT FOR REVIEW”, “needs review”, or any similar badge or label on any page.
- No Brett phone number anywhere. The existing JC Enterprises business number on the site stays.
- No DNS, domain, or GoDaddy changes.
- `npm run build` must pass.
- Delete this `handoff/` folder in the same commit as the fixes.
- Commit and push `preview/responsive` only. Never merge or touch `main`.

Production (leave it alone): `https://jcecs-com.vercel.app`, `dpl_qFsnELLvLj6D86vcu5qyxaA7YyjP`, `main` `8804565`.
