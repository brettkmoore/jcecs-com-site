# Before/after wire turn (preview only)

Do this in Build mode on `brettkmoore/jcecs-com-site`, on `preview/before-after`. Preview only. Do not merge to `main`. Do not push `main`. Do not change DNS, `robots.txt`, `X-Robots-Tag`, or any noindex settings.

TanStack Start site (routes in `src/routes/`, gallery in `src/components/portfolio-filter.tsx`). Do not add a Next.js route or `next/image`. Do not move or re-encode the images listed below; they are already in this branch.

When you are done, delete this `handoff/` folder **in the same commit** as the work. `npm run build` must pass. Push `preview/before-after` only. In your reply, list the files you changed and the preview URL, and confirm each check at the end.

## Standing rules (apply to everything)

- No "DRAFT FOR REVIEW", "needs review", or any similar badge or label on any page, including the demo route.
- No Brett phone number anywhere. The JC Enterprises business number already on the site stays.
- Keep the preview noindex exactly as it is (`robots` meta, `public/robots.txt`, `vercel.json` `X-Robots-Tag`).
- Accessible and touch-friendly from 375px to 1440px, no horizontal overflow.
- No DNS, domain, or GoDaddy changes.

## 1. Real before/after pairs (already committed)

- `src/data/before-after.ts` now has 7 pairs. Images are in `public/images/images/gallery/before-after/` (WebP, each pair cropped to the same aspect ratio). `src/generated/thumbs.json` has 640/1280 variants for the Stoecker pair. Do not edit the pair list except to fix a bug.
- Categories: `kitchens` has `stoecker-kitchen`, `legacy-kitchen`, `seattle-kitchen-dining`, `seattle-kitchen-l-shape`. `indoor` has `seattle-curved-stair`, `legacy-stair`, `legacy-great-room`.
- `PortfolioFilter` already renders a "Before & After" strip above the grid for kitchens, bathrooms, indoor and outdoor-kitchens when pairs exist. Make sure it now shows on `/jc-gallery` for Kitchens and Indoor Spaces, and on `/remodeling-and-renovations` (which starts on Kitchens). Bathrooms and Outdoor Kitchens have no pairs, so nothing new shows there (no empty heading).
- Layout: one column below 900px. From 900px up, show the sliders in a two-column grid inside the content width. Update the slider `sizes` to match, for example `(max-width: 900px) 100vw, 50vw`. A pair's title (from the data file) shows as a small caption under its slider, at 14px or larger.
- Do not add a "Before & After" filter chip. Do not wire these pairs into the lightbox.
- Keep the hidden `/before-after-demo` route (unlinked, noindex). Do not copy the demo pair into the data file.

## 2. Slider fixes (`src/components/before-after-slider.tsx`, `src/styles.css`)

Right now the "After" image is clipped from the left, so the "Before" label sits over the after photo, and the keys feel inverted. Use the standard layout instead:

- Handle position `p` is 0 to 100 from the left edge. The BEFORE photo shows to the LEFT of the handle and the AFTER photo shows to the RIGHT. Start at 50. Put the "Before" label at the left and the "After" label at the right, so each label sits over the photo it names. Fade a label out (opacity 0) when its side is narrower than about 72px, so it never covers the handle.
- `aria-valuenow` is `p`. `aria-valuetext` is `${p} percent before photo visible`. `aria-label` is "Before and after comparison". Keep `role="slider"` on the focusable handle, `aria-valuemin` 0, `aria-valuemax` 100, and the visible focus ring.
- Keyboard, all moving the handle in the direction of the key: ArrowLeft and ArrowDown subtract 5; ArrowRight and ArrowUp add 5; **PageDown subtracts 25 and PageUp adds 25** (the old behavior was inverted against the visible handle: fix it so PageUp always moves the handle right, PageDown left); Home goes to 0; End goes to 100. Clamp to 0..100.
- Keep pointer events (mouse, touch, pen), tap-to-jump, `touch-action: pan-y`, vertical scroll during touch, 44x44px handle target, and `prefers-reduced-motion`.
- Verify in a browser at 375, 768 and 1440px: drag, tap, each key above, and the focus ring. Screenshot the Kitchens strip at 390px and 1440px.

## 3. New gallery category: Commercial

The photos genuinely support one new category. Cindy's own folder is named "Commercial" and the old JC site had a "Commercial Builds" section. There are 11 finished, high-quality commercial interiors (900px source files, so no upscaling), already converted:

`public/images/images/gallery/homepage/Commercial/commercial-showroom-*.webp` (11 files: round-island-and-red-rug, open-kitchen-displays, red-feature-wall, white-kitchen-red-stools, demo-kitchen, kitchen-sink-detail, white-kitchen-with-tv, range-wall, tile-wall-and-bench, curved-appliance-wall, tile-sample-wall).

Do this:

- In `src/lib/site.ts`, add `commercialPhotos` from exactly those 11 files, and add `{ id: "commercial", label: "Commercial", files: commercialPhotos }` to the `groups` in `portfolio-filter.tsx`, after Home Build. Do not weave them into the "All" list (it stays residential first). Update the stale comment about showroom shots.
- `photoLabel`: give each a plain descriptive label (for example "Commercial showroom with a round island and red rug"). Do not name any brand or manufacturer. Do not mention people. Use the generic label "Commercial interior" as the fallback for files in `/Commercial/`.
- The old `01..07-Commercial-Builds.jpg` files in that folder are unused leftovers. Leave them; do not reference them.
- Check the filter chips still fit and scroll on a 375px screen.
- There are no finished photos for siding, roofing, flooring or additions, so do not add those categories. Decks and Outdoor Kitchens stay as they are.

## 4. Homepage hero

Replace the current stairs hero with the estate front elevation (`outdoor-spaces-004`, 5616x3744 source, not upscaled). Reason: the whole facade, both wings, the stone steps and the lawn fit in one frame, it holds up in a wide 16:9 crop on desktop, and the stairs frame has a black rail pole cutting through its center and clips the gable at wide crops.

Files already in the branch (all full frame, 3:2):

- `gallery/homepage/hero-estate-front-1280.webp` (1280x853)
- `gallery/homepage/hero-estate-front-2560.webp` (2560x1707)
- `gallery/homepage/hero-estate-front-3200.webp` (3200x2133)

Do this:

- In `src/lib/site.ts`: set `heroPhoto` to the 2560 file, `heroPhotoSmall` to the 1280 file, and add `heroPhotoLarge` for the 3200 file. `pageBanners.hero` and `slides` follow `heroPhoto`. Add `photoLabel` for all three filenames: "Street view of a finished brick-and-siding custom home with a stone walk, lamp posts and a curved stair, built by JC Enterprises". Keep the old stairs files in the repo and keep the static OG card as is.
- In `src/routes/index.tsx`: use `srcSet` with 1280w, 2560w and 3200w, `sizes="100vw"`, `width={2560}`, `height={1707}`, `fetchPriority="high"`, and the same three-entry `imageSrcSet` on the preload link.
- In `src/styles.css`, set the stage image `object-position` to `center 45%` so the house stays in frame on wide and short screens. Keep the existing headline gradient and `.stage-copy` readable. Do not bake an overlay into the image.
- Check the hero at 375x667, 390x844, 768x1024, 1440x900 and 1920x1080: the house roof and the entry stay visible, the headline is legible, and there is no horizontal scroll.

## 5. Checks before you push

- `npm run build` passes.
- Preview: confirm `X-Robots-Tag: noindex, nofollow, noarchive`, the robots meta, and `robots.txt` Disallow on the branch preview URL.
- Search the repo and the rendered pages for "DRAFT", "review", and any phone number that is not the JC Enterprises business number. There should be none.
- Check `/`, `/jc-gallery` (All, Kitchens, Indoor Spaces, Bathrooms, Commercial), `/remodeling-and-renovations`, and `/before-after-demo` at 375px and 1440px.
- Delete this `handoff/` folder in the same commit. Push `preview/before-after` only. Never merge to `main`.

Production (leave it alone): `https://jcecs-com.vercel.app`, `main` `d07c4da`, rollback `dpl_qFsnELLvLj6D86vcu5qyxaA7YyjP`.
