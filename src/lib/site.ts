export function media(file: string) {
  if (file.startsWith("/") || file.startsWith("http")) return file;
  const root = file.startsWith("wix/") ? "/images/" : "/images/images/";
  return (
    root +
    file
      .split("/")
      .map((part) => encodeURIComponent(part))
      .join("/")
  );
}

export const PHONE = "1-425-643-7986";
export const FAX = "1-425-562-6904";
export const LICENSE = "JCENTEC875JQ";
export const siteUrl = "https://jcecs-com.vercel.app";
export const siteDescription =
  "Seattle's premier home builder and remodeler since 1984. Luxury custom builds, remodeling and renovations, maintenance, and creation of your dream bathroom.";
export const ogImage = `${siteUrl}/og/jcecs-og-1200x630.jpg`;
export const ogImageAlt =
  "Curved stone stair and formal entry of a finished brick-and-siding custom home, built by JC Enterprises.";

export function pageMeta(title: string, path: string, description = siteDescription) {
  const url = `${siteUrl}${path === "/" ? "/" : path}`;
  return [
    { title },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];
}

const kitchens = "gallery/homepage/Kitchens";
const indoor = "gallery/homepage/IndoorSpaces";
const outdoor = "gallery/homepage/OutdoorSpaces";
const storage = "gallery/homepage/StorageSolutions";
const homes = "gallery/homepage/HomeBuild";
const pools = "gallery/homepage/Pools";
const baths = "gallery/homepage/Bathrooms";
const decks = "gallery/homepage/Decks";
const outdoorKitchens = "gallery/homepage/OutdoorKitchens";

/** Street view of the finished estate, 2560×1707. Not upscaled. */
export const heroPhoto = "gallery/homepage/hero-estate-front-2560.webp";
/** Same frame at 1280×853, for smaller viewports. */
export const heroPhotoSmall = "gallery/homepage/hero-estate-front-1280.webp";
/** Same frame at 3200×2133, for large screens. */
export const heroPhotoLarge = "gallery/homepage/hero-estate-front-3200.webp";

/** Distinct banners so pages do not repeat the same thin set. */
export const pageBanners = {
  hero: heroPhoto,
  custom: `${homes}/meckley-front-elevation.webp`,
  gallery: `${homes}/finished-house-front-elevation.webp`,
  about: `${homes}/wolff-entry-courtyard.webp`,
  contact: `${homes}/finished-house-driveway-elevation.webp`,
  services: `${kitchens}/fanning-open-kitchen-and-dining.webp`,
  remodel: `${kitchens}/wolff-open-kitchen-great-room.webp`,
  maintenance: `${indoor}/great-room-with-arched-windows.webp`,
  why: `${indoor}/living-room-with-fireplace-and-art.webp`,
  bath: `${baths}/marble-walk-in-shower.webp`,
};

export const bathroomPhotos = [
  `${baths}/marble-walk-in-shower.webp`,
  `${baths}/black-tile-walk-in-shower.webp`,
  `${baths}/bathroom-high-res-tile-shower.webp`,
  `${baths}/bathroom-high-res-vanity.webp`,
  `${baths}/bathroom-high-res-shower.webp`,
  `${baths}/bathroom-clawfoot-tub.webp`,
  `${baths}/bathroom-double-vanity.webp`,
  `${baths}/bathroom-freestanding-tub.webp`,
  `${baths}/bathroom-glass-shower-and-vanity.webp`,
  `${baths}/bathroom-modern-vanity.webp`,
  `${baths}/bathroom-soaking-tub.webp`,
  `${baths}/bathroom-tub-and-vanity-angle.webp`,
  `${baths}/bathroom-vanity-and-mirror.webp`,
  `${baths}/bathroom-white-tile-shower.webp`,
  `${baths}/meckley-powder-room-stone-vanity.webp`,
  `${baths}/meckley-bathroom-glass-block.webp`,
  `${baths}/meckley-bathroom-tub-and-tile.webp`,
  `${baths}/meckley-bathroom-double-vanity.webp`,
  "gallery/homepage/Bathrooms/32-Bathrooms.jpg",
  "gallery/homepage/Bathrooms/30-Bathrooms.jpg",
  "gallery/homepage/Bathrooms/30b-Bathrooms.jpg",
  "gallery/homepage/Bathrooms/31-Bathrooms.jpg",
  "gallery/homepage/Bathrooms/33-Bathrooms.jpg",
  "gallery/homepage/Bathrooms/34-Bathrooms.jpg",
];

export const kitchenPhotos = [
  `${kitchens}/fanning-kitchen-range-and-island.webp`,
  `${kitchens}/fanning-open-kitchen-and-dining.webp`,
  `${kitchens}/wolff-modern-kitchen-island.webp`,
  `${kitchens}/wolff-open-kitchen-great-room.webp`,
  `${kitchens}/meckley-kitchen-island-and-beams.webp`,
  `${kitchens}/stoecker-kitchen-finished.webp`,
  `${kitchens}/wolff-modern-kitchen-appliance-wall.webp`,
  `${kitchens}/wolff-modern-kitchen-long-island.webp`,
  `${kitchens}/meckley-kitchen-with-stone-fireplace.webp`,
  `${kitchens}/white-kitchen-with-range-and-island.webp`,
  `${kitchens}/kitchen-with-wood-island-and-stools.webp`,
  `${kitchens}/kitchen-open-to-living-space.webp`,
  `${kitchens}/kitchen-island-with-pendant-lights.webp`,
  `${kitchens}/classic-kitchen-wood-cabinets.webp`,
  `${kitchens}/classic-kitchen-toward-windows.webp`,
  `${kitchens}/classic-kitchen-island-seating.webp`,
  `${kitchens}/kitchen-dark-cabinets-and-island.webp`,
  `${kitchens}/kitchen-with-breakfast-bar.webp`,
  `${kitchens}/compact-finished-kitchen.webp`,
  `${kitchens}/compact-white-kitchen-with-window.webp`,
  `${kitchens}/contemporary-kitchen-bar-and-hood.webp`,
  `${kitchens}/traditional-kitchen-one.webp`,
  `${kitchens}/traditional-kitchen-two.webp`,
  `${kitchens}/traditional-kitchen-four.webp`,
  `${kitchens}/traditional-kitchen-six.webp`,
  `${kitchens}/traditional-kitchen-seven.webp`,
  `${kitchens}/traditional-kitchen-eight.webp`,
];

export const indoorPhotos = [
  `${indoor}/two-story-foyer-with-chandelier.webp`,
  `${indoor}/grand-stair-hall.webp`,
  `${indoor}/great-room-with-arched-windows.webp`,
  `${indoor}/living-room-with-fireplace-and-art.webp`,
  `${indoor}/wolff-great-room-toward-windows.webp`,
  `${indoor}/wolff-living-room-stone-fireplace.webp`,
  `${indoor}/wolff-living-room-forest-views.webp`,
  `${indoor}/wolff-entry-with-piano.webp`,
  `${indoor}/wolff-primary-bedroom.webp`,
  `${indoor}/wolff-floating-stair.webp`,
  `${indoor}/wolff-loft-overlooking-kitchen.webp`,
  `${indoor}/wolff-lower-living-room.webp`,
  `${indoor}/wolff-billiards-room.webp`,
  `${indoor}/dining-room-with-windows.webp`,
  `${indoor}/dining-table-place-setting.webp`,
  `${indoor}/formal-dining-with-chandelier.webp`,
  `${indoor}/sunroom-dining-area.webp`,
  `${indoor}/living-room-with-sofa-and-windows.webp`,
  `${indoor}/living-room-fireplace-seating.webp`,
  `${indoor}/living-room-with-fireplace-and-tv.webp`,
  `${indoor}/living-room-white-fireplace.webp`,
  `${indoor}/living-area-toward-windows.webp`,
  `${indoor}/sitting-room-with-view.webp`,
  `${indoor}/bedroom-with-sitting-area.webp`,
  `${indoor}/canopy-bedroom.webp`,
  `${indoor}/family-room-with-sectional.webp`,
  `${indoor}/billiards-room-with-wood-ceiling.webp`,
  `${indoor}/built-in-wet-bar-and-hutch.webp`,
  `${indoor}/butler-island-and-french-doors.webp`,
  `${indoor}/stone-fireplace-living-room.webp`,
  `${indoor}/stone-fireplace-living-room-angle.webp`,
  `${indoor}/modern-open-interior-with-columns.webp`,
  `${indoor}/modern-living-room-with-media-wall.webp`,
  `${indoor}/meckley-stone-entry-and-door.webp`,
  `${indoor}/meckley-stair-hall.webp`,
  `${indoor}/meckley-wood-dining-room.webp`,
  `${indoor}/meckley-living-room-stone-fireplace.webp`,
  `${indoor}/meckley-sunroom-seating.webp`,
  `${indoor}/meckley-breakfast-nook.webp`,
  `${indoor}/meckley-dining-room-with-fireplace.webp`,
  `${indoor}/meckley-bedroom.webp`,
  `${indoor}/meckley-upper-landing.webp`,
  `${indoor}/meckley-canopy-bedroom.webp`,
  `${indoor}/meckley-bedroom-sitting.webp`,
  `${indoor}/meckley-billiards-room.webp`,
];

export const outdoorPhotos = [
  `${outdoor}/timber-pergola-patio-one.webp`,
  `${outdoor}/timber-pergola-patio-two.webp`,
  `${outdoor}/timber-pergola-patio-three.webp`,
  `${outdoor}/timber-pergola-patio-four.webp`,
  `${outdoor}/wolff-covered-outdoor-kitchen.webp`,
  `${outdoor}/outdoor-kitchen.webp`,
  `${outdoor}/pergola-with-fireplace.webp`,
  `${outdoor}/outdoor-living-room-fireplace.webp`,
  `${outdoor}/covered-patio-dining.webp`,
  `${outdoor}/covered-patio-dining-portrait.webp`,
  `${outdoor}/covered-outdoor-seating.webp`,
  `${outdoor}/patio-and-landscaping.webp`,
  `${outdoor}/outdoor-room-detail.webp`,
  `${outdoor}/meckley-backyard-lawn-and-trees.webp`,
];

export const storagePhotos = [
  `${storage}/wolff-pantry-and-wine-storage.webp`,
  `${storage}/wolff-custom-wardrobe-closet.webp`,
  `${storage}/meckley-built-in-wine-storage.webp`,
  `${storage}/meckley-built-in-desk-and-shelves.webp`,
];

export const homePhotos = [
  `${homes}/wolff-twilight-front-elevation.webp`,
  `${homes}/wolff-entry-courtyard.webp`,
  `${homes}/wolff-rear-elevation-in-trees.webp`,
  `${homes}/wolff-twilight-house-and-pool.webp`,
  `${homes}/meckley-front-elevation.webp`,
  `${homes}/meckley-aerial-of-finished-home.webp`,
  `${homes}/meckley-driveway-approach.webp`,
  `${homes}/meckley-rear-patio-elevation.webp`,
  `${homes}/finished-house-front-elevation.webp`,
  `${homes}/finished-house-driveway-elevation.webp`,
  `${homes}/alton-finished-homes-panorama.webp`,
];

export const poolPhotos = [
  `${pools}/wolff-twilight-pool-and-patio.webp`,
  `${pools}/wolff-pool-spa-and-terrace.webp`,
  `${pools}/pool-and-fire-feature-evening.webp`,
  `${pools}/pool-and-fire-pit-wide.webp`,
  `${pools}/pool-and-fire-pit-angle.webp`,
];

export const deckPhotos = [
  `${decks}/timber-deck-and-pergola-fireplace.webp`,
  `${decks}/timber-deck-built-in-grill.webp`,
  `${decks}/timber-deck-under-pergola-seating.webp`,
  `${decks}/timber-deck-steps-and-pergola.webp`,
];

export const outdoorKitchenPhotos = [
  `${outdoorKitchens}/covered-outdoor-kitchen-with-grills.webp`,
  `${outdoorKitchens}/outdoor-kitchen-island-and-grill.webp`,
  `${outdoorKitchens}/outdoor-kitchen-bar-toward-grill.webp`,
  `${outdoorKitchens}/pergola-built-in-outdoor-kitchen.webp`,
];

export const servicePhotos = {
  custom: pageBanners.custom,
  remodel: `${kitchens}/fanning-kitchen-range-and-island.webp`,
  bath: pageBanners.bath,
};

const commercial = "gallery/homepage/Commercial";

export const commercialPhotos = [
  `${commercial}/commercial-showroom-round-island-and-red-rug.webp`,
  `${commercial}/commercial-showroom-open-kitchen-displays.webp`,
  `${commercial}/commercial-showroom-red-feature-wall.webp`,
  `${commercial}/commercial-showroom-white-kitchen-red-stools.webp`,
  `${commercial}/commercial-showroom-demo-kitchen.webp`,
  `${commercial}/commercial-showroom-kitchen-sink-detail.webp`,
  `${commercial}/commercial-showroom-white-kitchen-with-tv.webp`,
  `${commercial}/commercial-showroom-range-wall.webp`,
  `${commercial}/commercial-showroom-tile-wall-and-bench.webp`,
  `${commercial}/commercial-showroom-curved-appliance-wall.webp`,
  `${commercial}/commercial-showroom-tile-sample-wall.webp`,
];

function weave(lists: string[][]) {
  const max = Math.max(...lists.map((list) => list.length));
  const out: string[] = [];
  for (let i = 0; i < max; i++) {
    for (const list of lists) {
      const file = list[i];
      if (file) out.push(file);
    }
  }
  return [...new Set(out)];
}

/** Residential rooms first. Commercial interiors stay on their own filter. */
export const allPhotos = weave([
  homePhotos,
  kitchenPhotos,
  bathroomPhotos,
  outdoorPhotos,
  deckPhotos,
  outdoorKitchenPhotos,
  poolPhotos,
  indoorPhotos,
  storagePhotos,
]);

export function photoLabel(file: string) {
  if (
    file.endsWith("hero-estate-front-3200.webp") ||
    file.endsWith("hero-estate-front-2560.webp") ||
    file.endsWith("hero-estate-front-1280.webp")
  ) {
    return "Street view of a finished brick-and-siding custom home with a stone walk, lamp posts and a curved stair, built by JC Enterprises";
  }
  if (
    file.endsWith("hero-estate-stairs-2560.webp") ||
    file.endsWith("hero-estate-stairs-1280.webp")
  ) {
    return "Curved stone stair and formal entry of a finished brick-and-siding custom home, built by JC Enterprises";
  }
  if (file.endsWith("hero-wolff-twilight-front-elevation.webp")) {
    return "Twilight front elevation of a modern custom home among evergreens, with warm interior lighting, stone and wood cladding, and a paved motor court, built by JC Enterprises";
  }
  if (file.endsWith("hero-fanning-kitchen-island.webp")) {
    return "Custom white kitchen with a granite island, professional range, and dining room beyond, built by JC Enterprises";
  }
  if (file.includes("/Commercial/")) {
    const name = file.split("/").pop() ?? "";
    const labels: Record<string, string> = {
      "commercial-showroom-round-island-and-red-rug.webp":
        "Commercial showroom with a round island and red rug",
      "commercial-showroom-open-kitchen-displays.webp":
        "Commercial showroom with open kitchen displays",
      "commercial-showroom-red-feature-wall.webp": "Commercial showroom with a red feature wall",
      "commercial-showroom-white-kitchen-red-stools.webp":
        "Commercial showroom white kitchen with red stools",
      "commercial-showroom-demo-kitchen.webp": "Commercial showroom demo kitchen",
      "commercial-showroom-kitchen-sink-detail.webp": "Commercial showroom kitchen sink",
      "commercial-showroom-white-kitchen-with-tv.webp":
        "Commercial showroom white kitchen with a wall-mounted screen",
      "commercial-showroom-range-wall.webp": "Commercial showroom cooking wall",
      "commercial-showroom-tile-wall-and-bench.webp": "Commercial showroom tile wall and bench",
      "commercial-showroom-curved-appliance-wall.webp":
        "Commercial showroom with a curved appliance wall",
      "commercial-showroom-tile-sample-wall.webp": "Commercial showroom tile sample wall",
    };
    return labels[name] ?? "Commercial interior";
  }
  const base = file.split("/").pop() ?? file;
  const stem = base.replace(/\.[^.]+$/, "");
  if (!/^\d/.test(stem) && stem.includes("-") && !stem.startsWith("Home-page")) {
    const words = stem.replace(/-/g, " ");
    return words.charAt(0).toUpperCase() + words.slice(1);
  }
  if (file.includes("/Kitchens/")) return "Kitchen";
  if (file.includes("/Bathrooms/")) return "Bathroom";
  if (file.includes("/IndoorSpaces/")) return "Indoor room";
  if (file.includes("/OutdoorSpaces/")) return "Outdoor space";
  if (file.includes("/Decks/")) return "Deck";
  if (file.includes("/OutdoorKitchens/")) return "Outdoor kitchen";
  if (file.includes("/StorageSolutions/")) return "Storage";
  if (file.includes("/Pools/")) return "Pool";
  if (file.includes("/HomeBuild/") || file === heroPhoto) return "Custom home";
  return "Project";
}

/** Kept so the unused slider module still typechecks. Not shown on the homepage. */
export const slides = [heroPhoto];
