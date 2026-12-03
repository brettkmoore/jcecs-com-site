# Photos turn 3 — Wolff twilight hero, then go live on main

Brett picked the Wolff twilight front elevation (the modern home at dusk) as the jcecs.com homepage hero, replacing the Fanning kitchen. He also approved going live on jcecs.com (via Optimus, Dec 3, 2026, 12:37 PM ET). Do all of this in this one turn, on `brettkmoore/jcecs-com-site`.

## 1. Swap the homepage hero

- Set the homepage hero (`heroPhoto`, `pageBanners.hero`, and `slides` in `src/lib/site.ts`, and the `<img>` in `src/routes/index.tsx`) to:

  `gallery/homepage/hero-wolff-twilight-front-elevation.webp`

  The file is already in `public/images/images/gallery/homepage/`. It is 1154×641, quality 80, EXIF/GPS stripped. It was cropped 40px from the bottom of the NWMLS listing copy so the watermark is gone. Do not upscale it, and do not bake any overlay into the image.

- Use clear alt text, for example: “Twilight front elevation of a modern custom home among evergreens, with warm interior lighting, stone and wood cladding, and a paved motor court, built by JC Enterprises.”

- Keep the Fanning kitchen in the Kitchens gallery (`fanning-kitchen-range-and-island.webp` and `fanning-open-kitchen-and-dining.webp`). Leave `hero-fanning-kitchen-island.webp` in the repo but drop it from the homepage hero and from `slides`.

- Leave `gallery/homepage/HomeBuild/wolff-twilight-front-elevation.webp` in the Home Build gallery.

## 2. Add a subtle dark gradient overlay (CSS only)

The source is well below 2400px wide, so the full-bleed hero needs a subtle dark gradient to hold up. Do not paint it into the WebP.

`.stage-copy` in `src/styles.css` currently uses a flat `background: rgba(0, 0, 0, 0.45)`. Replace that flat fill with a subtle gradient of similar mid-strength so the headline stays readable and the photo is not crushed. Example:

```css
.stage-copy {
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.55) 0%,
    rgba(0, 0, 0, 0.38) 45%,
    rgba(0, 0, 0, 0.32) 100%
  );
}
```

Do not add a second overlay on top of the existing 0.45 fill. One gradient, CSS only.

## 3. Keep the rest of the photo work

- Keep all 132 gallery WebPs.
- Keep the Decks and Outdoor Kitchens categories in the gallery filters and the site nav, with their photos.
- Do not remove or reshuffle other gallery categories.

## 4. Production noindex — checked Dec 3, 2026

`main` (and current production, `dpl_5BS59EuC9VNTPoYZtF5TnNTTRu4X` on `3408b6d`) is **not indexable** today. Keep that exact production setup. Do not make the site indexable.

On `main` today:

- `public/robots.txt` is `User-agent: *` / `Disallow: /` with the preview-only comment.
- `vercel.json` sends `X-Robots-Tag: noindex, nofollow, noarchive`.
- `src/routes/__root.tsx` has meta `robots` `noindex, nofollow`.

`photos/cindy-webp` already matches this. When you merge, leave these three in place. Do not remove noindex, do not open `robots.txt`, and do not add a different preview-only rule.

## 5. Build, commit, then go live

1. `npm run build` must pass.
2. No review or draft badges. No Brett phone number. No DNS, domain, or GoDaddy changes.
3. Delete this `handoff/` folder after you have executed it.
4. Commit only on `photos/cindy-webp` first (not directly to `main`).
5. Then merge `photos/cindy-webp` into `main` and push `main` so production deploys to jcecs.com.
6. Rollback if needed: current production `dpl_5BS59EuC9VNTPoYZtF5TnNTTRu4X` (`main` `3408b6d`).
