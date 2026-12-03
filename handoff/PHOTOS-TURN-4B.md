# Photos turn 4B — Wolff twilight pool hero (preview only)

Brett asked for a preview of the Wolff backyard/pool twilight as the homepage hero, on `preview/hero-wolff-pool`. Do this work in Build mode on `brettkmoore/jcecs-com-site`. This branch is a preview only. Do not merge to `main`. Do not push `main`. Do not change DNS, `robots.txt`, `X-Robots-Tag`, or any noindex settings.

## Source

Highest-resolution copy we can reach: `Wolff/Upd. Photos for Webpage/14.jfif`, 1019×660. EXIF says it was taken on a Sony ILCE-7RM4 as a 9504×6336 original (2021-03-09 17:49:50, 1s, f/8, 12mm). That original file is not in the share. A close alternate is `17.jfif` (drone, Hasselblad L1D-20c, 1019×621 here; EXIF original 5464×3640), which shows more of the house and a lighter sky. Use `14.jfif` (pool-forward blue-hour shot).

The 1080p video has pool shots at 1920×1080, but they are daytime or late-day, not this twilight still. Do not use a video frame.

Because 1019px is below 1280 and 2560, there is no 1280 or 2560 WebP. Do not upscale.

The hero WebP is already in this branch:

`public/images/images/gallery/homepage/hero-wolff-twilight-pool-and-patio.webp`

It is 1019×660, quality 80, EXIF/GPS stripped.

## What to do

1. Stay on `preview/hero-wolff-pool` (created from `main` `1fdc864`).
2. Set the homepage hero (`heroPhoto`, `pageBanners.hero`, and `slides` in `src/lib/site.ts`, and the `<img>` in `src/routes/index.tsx`) to:

   `gallery/homepage/hero-wolff-twilight-pool-and-patio.webp`

3. Add a `photoLabel` for that hero filename, for example: “Twilight backyard and pool of a modern custom home, with patio, lounge chairs, and warm interior lighting, built by JC Enterprises.”
4. Leave `gallery/homepage/Pools/wolff-twilight-pool-and-patio.webp` in the Pools gallery. Keep the Wolff twilight front file in the Home Build gallery and in `public`, but it should not be the homepage hero on this branch.
5. Keep the existing `.stage-copy` CSS gradient (this source is also well below 2400px). Do not bake an overlay into the image. You may set `.stage > img` `object-position` to `center` if the pool needs to stay in frame.
6. Keep all 132 gallery WebPs, Decks, Outdoor Kitchens, and the Fanning kitchen in the Kitchens gallery.
7. Keep production noindex as it is on `main` today (`robots.txt` Disallow all, `X-Robots-Tag: noindex, nofollow, noarchive`, meta `noindex, nofollow`).
8. `npm run build` must pass. No review or draft badges. No Brett phone number. No DNS changes.
9. Delete this `handoff/` folder after you have executed it.
10. Commit on `preview/hero-wolff-pool` and push this preview branch only.

Do not merge to `main`. Current production rollback remains `dpl_FgsWM1MfYs2WusAAeCMcUkzcSiW3` (`main` `1fdc864`).
