# Photos turn 4A — Wolff twilight front hero (preview only)

Brett asked for a higher-resolution original of the Wolff twilight front elevation, and for a preview of that hero on `preview/hero-wolff-front`. Do this work in Build mode on `brettkmoore/jcecs-com-site`. This branch is a preview only. Do not merge to `main`. Do not push `main`. Do not change DNS, `robots.txt`, `X-Robots-Tag`, or any noindex settings.

## What we found

The 9504×6336 Sony ILCE-7RM4 original is **not** in Cindy’s Website Photos share, not in the Wolff Listing / MLS / Upd. Photos folders, and not in any other cindy.jcecs@gmail.com file we can reach (no `.tif`, `.dng`, or `.arw`). Contact sheets only *reference* `01.tif`–`119.tif`; those TIF files are not in Drive. The best copy we can use is still the NWMLS listing `1.webp` at 1154×681, cropped 40px from the bottom to 1154×641 to remove the watermark.

The 1080p property video (`20348_NE_85th_V05.mp4`, 1920×1080, 24fps, 148.75s) has a twilight front sequence at about 126–131s. The sharpest frame (t=129.875s) is 1920×1080 but softer than the still, and it is a slightly different angle. Do not replace the still with a video frame.

Because 1154px is below 1280 and 2560, there is no 1280 or 2560 WebP. Do not upscale.

## What to do

1. Stay on `preview/hero-wolff-front` (created from `main` `1fdc864`).
2. Keep the homepage hero as `gallery/homepage/hero-wolff-twilight-front-elevation.webp` (1154×641, already on this branch / on `main`). Keep the existing alt text and the existing `.stage-copy` CSS gradient. Do not bake an overlay into the image.
3. Keep all 132 gallery WebPs, Decks, Outdoor Kitchens, and the Fanning kitchen in the Kitchens gallery.
4. Keep production noindex as it is on `main` today (`robots.txt` Disallow all, `X-Robots-Tag: noindex, nofollow, noarchive`, meta `noindex, nofollow`).
5. `npm run build` must pass. No review or draft badges. No Brett phone number. No DNS changes.
6. Delete this `handoff/` folder after you have executed it.
7. Commit on `preview/hero-wolff-front` and push this preview branch only. If the hero is already correct and deleting `handoff/` is the only change, commit that cleanup and push the branch.

Do not merge to `main`. Current production rollback remains `dpl_FgsWM1MfYs2WusAAeCMcUkzcSiW3` (`main` `1fdc864`).
