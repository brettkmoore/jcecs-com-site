# Photos turn 4C — High-res outdoor kitchen / covered deck hero (preview only)

Neither Wolff twilight option is at least ~2400px and sharp, so this preview uses the sharpest high-res finished exterior in Cindy’s share. Do this work in Build mode on `brettkmoore/jcecs-com-site`, on `preview/hero-hires`. This branch is a preview only. Do not merge to `main`. Do not push `main`. Do not change DNS, `robots.txt`, `X-Robots-Tag`, or any noindex settings.

## Source

`Exterior Rooms/20220808_140456.jpg`, 4000×3000, a finished covered outdoor kitchen and deck (phone still, 2022-08-08). This is not the Wolff house. Other 4000×3000 / 4032×3024 files in the share are mostly construction or interiors. The finished brick-house fronts (`Exterior-Rooms/7.jpg` 1280×795 and `8.jpg` 1280×868) are strong compositions but below 2400px.

Two WebPs are already in this branch (quality 80, EXIF/GPS stripped, not upscaled):

- `public/images/images/gallery/homepage/hero-outdoor-kitchen-covered-deck-2560.webp` (2560×1920)
- `public/images/images/gallery/homepage/hero-outdoor-kitchen-covered-deck-1280.webp` (1280×960)

## What to do

1. Stay on `preview/hero-hires` (created from `main` `1fdc864`).
2. Set the homepage hero (`heroPhoto`, `pageBanners.hero`, and `slides` in `src/lib/site.ts`) to the 2560 WebP:

   `gallery/homepage/hero-outdoor-kitchen-covered-deck-2560.webp`

3. In `src/routes/index.tsx`, point the stage `<img>` at that file and add a `srcset` so the 1280 WebP can serve smaller viewports, for example:

   `srcset=".../hero-outdoor-kitchen-covered-deck-1280.webp 1280w, .../hero-outdoor-kitchen-covered-deck-2560.webp 2560w"`
   `sizes="100vw"`

   Use `media()` the same way as the existing `src`. Keep clear alt text, for example: “Covered outdoor kitchen and cedar deck among evergreens, with a stone fireplace and lounge seating, built by JC Enterprises.”
4. Add a `photoLabel` for the 2560 filename (and the 1280 filename if you reference it). Keep the existing `.stage-copy` CSS gradient so the headline stays readable. Do not bake an overlay into the image. You may set `.stage > img` `object-position` to `center` if needed (the source is 4:3).
5. Do not add these hero files to a gallery category. Keep all 132 gallery WebPs, Decks, Outdoor Kitchens, and the Fanning kitchen in the Kitchens gallery. Leave the Wolff twilight front file in the repo and in Home Build, but it should not be the homepage hero on this branch.
6. Keep production noindex as it is on `main` today (`robots.txt` Disallow all, `X-Robots-Tag: noindex, nofollow, noarchive`, meta `noindex, nofollow`).
7. `npm run build` must pass. No review or draft badges. No Brett phone number. No DNS changes.
8. Delete this `handoff/` folder after you have executed it.
9. Commit on `preview/hero-hires` and push this preview branch only.

Do not merge to `main`. Current production rollback remains `dpl_FgsWM1MfYs2WusAAeCMcUkzcSiW3` (`main` `1fdc864`).
