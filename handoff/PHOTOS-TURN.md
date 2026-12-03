# Photos turn — Cindy Hurtt Website Photos

Read and execute this file, then delete the `handoff/` folder when you are done.

You are in the `Carl Hurtt - jcecs.com` Build chat. Work on branch `photos/cindy-webp` (already pushed; based on `main` at `3408b6d`). Do **not** commit to `main` and do **not** deploy production or change DNS.

## What is already on this branch

124 optimized WebP photos from Cindy Hurtt's "Website Photos" Drive share are already committed under the existing gallery path, with new folders for the missing categories:

`public/images/images/gallery/homepage/{Kitchens,IndoorSpaces,OutdoorSpaces,StorageSolutions,HomeBuild,Pools,Bathrooms}/`

- Max 2000px on the long edge, quality ~80, EXIF and GPS stripped, descriptive kebab-case names.
- Existing JPG/JPG gallery files were **not** overwritten. Add the new files alongside them.
- Suggested alt text can follow each filename (kebab-case, spaces, no need to mention "WebP").

Counts: Kitchens 27, Indoor 45, Outdoor 14, Storage 4, Home Build 11, Pools 5, Bathrooms 18.

## What to change in the site

1. Wire the new files into `src/lib/site.ts` (`kitchenPhotos`, `indoorPhotos`, `outdoorPhotos`, `storagePhotos`, `bathroomPhotos`, and `homePhotos`). `homePhotos` is currently only the hero (`Home-page-slide-show-pic-small.jpg`) — that is the worst gap. Add the new `HomeBuild/` photos there.
2. There is no Pools category in the portfolio filter today. Add a Pools group and point it at `gallery/homepage/Pools/`.
3. **Replace repeated or placeholder gallery images first** in Kitchens, Indoor, Outdoor, Storage, Home Build, and Pools. Outdoor currently has only 4 unique photos; Home Build is essentially empty; Pools does not exist. Do not leave a category showing the same small set as banners across pages when unique new photos exist.
4. Keep Bathrooms in the gallery (it already has a filter group) and add the new bathroom WebPs.
5. Showroom / Commercial shots stay out of the main gallery, as the existing comment in `site.ts` says.
6. Write meaningful alt text for every new image.
7. Keep the preview noindex (page meta, robots.txt, and Vercel headers). Do not add any "DRAFT FOR REVIEW", "needs review", or similar review badge or label.
8. Brett's phone number must never appear anywhere on the site. The company number already in `site.ts` (`1-425-643-7986`) may stay.
9. `npm run build` must pass.
10. Commit your code changes on `photos/cindy-webp` (not `main`, not a production deploy). Then delete `handoff/`.

## Suggested first-use files (priority gaps)

- Home Build: `wolff-twilight-front-elevation.webp`, `wolff-entry-courtyard.webp`, `wolff-rear-elevation-in-trees.webp`, `wolff-twilight-house-and-pool.webp`, `meckley-front-elevation.webp`, `meckley-aerial-of-finished-home.webp`, `finished-house-front-elevation.webp`, `finished-house-driveway-elevation.webp`
- Pools: `wolff-twilight-pool-and-patio.webp`, `wolff-pool-spa-and-terrace.webp`, `pool-and-fire-feature-evening.webp`, `pool-and-fire-pit-wide.webp`, `pool-and-fire-pit-angle.webp`
- Outdoor: the four `timber-pergola-patio-*.webp` files, `wolff-covered-outdoor-kitchen.webp`, `outdoor-kitchen.webp`, `pergola-with-fireplace.webp`, `outdoor-living-room-fireplace.webp`
- Storage: `wolff-pantry-and-wine-storage.webp`, `wolff-custom-wardrobe-closet.webp`, `meckley-built-in-wine-storage.webp`, `meckley-built-in-desk-and-shelves.webp`
- Kitchens: start with `fanning-kitchen-range-and-island.webp`, `fanning-open-kitchen-and-dining.webp`, `wolff-modern-kitchen-island.webp`, `wolff-open-kitchen-great-room.webp`, `meckley-kitchen-island-and-beams.webp`, `stoecker-kitchen-finished.webp`

A full filename list is in `handoff/WEBP-LIST.md`.
