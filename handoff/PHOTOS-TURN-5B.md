# Photos turn 5B — Brick estate courtyard and fountain (preview only)

Brett asked for a better homepage hero after confirming Cindy has no higher-res Wolff originals. This preview uses a finished high-end home exterior from the recovered jcecs Wayback / WordPress image pack (also in Carl Hurtt’s work folder). Do this work in Build mode on `brettkmoore/jcecs-com-site`, on `preview/hero-estate-courtyard`. This branch is a preview only. Do not merge to `main`. Do not push `main`. Do not change DNS, `robots.txt`, `X-Robots-Tag`, or any noindex settings.

## Source

`jcecs-archive/portfolio-photos/Outdoor Spaces/outdoor-spaces-003-5616x3744.jpg`, 5616×3744. Laplacian variance at 1200px width: 1117.6. No watermark. Landscape crop with sky and foreground for the headline overlay.

Two WebPs are already in this branch (quality 85, EXIF/GPS stripped, not upscaled):

- `public/images/images/gallery/homepage/hero-estate-courtyard-2560.webp` (2560×1707)
- `public/images/images/gallery/homepage/hero-estate-courtyard-1280.webp` (1280×853)

## What to do

1. Stay on `preview/hero-estate-courtyard` (created from `main` `1fdc864`).
2. Set the homepage hero (`heroPhoto`, `pageBanners.hero`, and `slides` in `src/lib/site.ts`) to the 2560 WebP:

   `gallery/homepage/hero-estate-courtyard-2560.webp`

3. In `src/routes/index.tsx`, point the stage `<img>` at that file and add a `srcset` so the 1280 WebP can serve smaller viewports, for example:

   `srcset=".../hero-estate-courtyard-1280.webp 1280w, .../hero-estate-courtyard-2560.webp 2560w"`
   `sizes="100vw"`

   Use `media()` the same way as the existing `src`. Use this alt text: “Courtyard and fountain in front of a finished brick-and-siding custom home, with hedges and a covered terrace, built by JC Enterprises.”
4. Add a `photoLabel` for the 2560 filename (and the 1280 filename if you reference it). Keep the existing `.stage-copy` CSS gradient so the headline stays readable. Do not bake an overlay into the image. You may set `.stage > img` `object-position` to `center` if the house needs to stay in frame.

5. Do not add these hero files to a gallery category. Keep all 132 gallery WebPs, Decks, Outdoor Kitchens, and the Fanning kitchen in the Kitchens gallery. Leave the current Wolff twilight front file in the repo and in Home Build, but it should not be the homepage hero on this branch.
6. Keep production noindex as it is on `main` today (`robots.txt` Disallow all, `X-Robots-Tag: noindex, nofollow, noarchive`, meta `noindex, nofollow`).
7. `npm run build` must pass. No review or draft badges. No Brett phone number. No DNS changes.
8. Delete this `handoff/` folder after you have executed it.
9. Commit on this preview branch and push this preview branch only.

Do not merge to `main`. Current production rollback remains `dpl_FgsWM1MfYs2WusAAeCMcUkzcSiW3` (`main` `1fdc864`).
