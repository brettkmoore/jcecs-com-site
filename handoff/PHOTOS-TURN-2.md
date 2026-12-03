# Photos turn 2 — new categories and homepage hero

Read and execute this file, then delete the `handoff/` folder when you are done.

Work on branch `photos/cindy-webp` (already includes commit `83f78a4` from turn 1). Do **not** commit to `main` and do **not** deploy production, Publish, or change DNS.

## New category photos (already on this branch)

Two new folders are already committed under the existing gallery path:

- `public/images/images/gallery/homepage/Decks/` — 4 WebPs
- `public/images/images/gallery/homepage/OutdoorKitchens/` — 4 WebPs

Filenames are in `handoff/WEBP-LIST.md`. Max 2000px, quality ~80, EXIF/GPS stripped.

## What to change

1. Add **Decks** and **Outdoor Kitchens** to the gallery filters in `src/components/portfolio-filter.tsx` and to the site navigation (for example the Services menu in `src/components/site-frame.tsx`, in a way that matches existing items like Bathrooms). Wire the new files into `src/lib/site.ts` as new lists (e.g. `deckPhotos`, `outdoorKitchenPhotos`) and include them in `allPhotos` and the photo-type labels.
2. These photos may also stay in Outdoor Spaces; do not remove the turn 1 Outdoor set.
3. **Homepage hero.** Swap `heroPhoto` (currently `HomeBuild/wolff-twilight-front-elevation.webp`, only 1019px wide) to:

   `gallery/homepage/hero-fanning-kitchen-island.webp`

   That file is a 2400×1580 WebP of the Fanning kitchen (granite island, professional range, dining room beyond). It is the strongest professional, wide, well-lit photo in the set that can actually be delivered sharp at hero size. Write meaningful alt text (suggestion in WEBP-LIST.md). Keep the Wolff twilight shot in the Home Build gallery.
4. **Bathrooms is already wired** from turn 1: 18 new WebPs are in `bathroomPhotos` and the Bathrooms filter, and Services already has a Bathrooms link. You do not need to re-add Bathrooms. Optional cleanup: `bathroomPhotos` still appends 6 older JPGs (`30-Bathrooms.jpg` through `34-Bathrooms.jpg`); you may drop those old files from the list if the new set is enough, but that is not required.
5. Keep the preview noindex (page meta, robots.txt, and Vercel headers). Do not add any "DRAFT FOR REVIEW", "needs review", or similar review badge or label.
6. Brett's phone number must never appear. The company number already in the site (`1-425-643-7986`) may stay.
7. `npm run build` must pass.
8. Commit on `photos/cindy-webp` only (not `main`, not a production deploy). Then delete `handoff/`.

## Categories reviewed but not added

Siding, roofing, flooring, and additions do not have at least four strong, professional, finished photos. Details are in `handoff/USED-SKIPPED.md`.
