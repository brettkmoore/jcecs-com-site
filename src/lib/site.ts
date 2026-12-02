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

/** Estate exterior used as the full-bleed homepage hero. */
export const heroPhoto = "Home-page-slide-show-pic-small.jpg";

export const bathroomPhotos = [
  "gallery/homepage/Bathrooms/32-Bathrooms.jpg",
  "gallery/homepage/Bathrooms/30-Bathrooms.jpg",
  "gallery/homepage/Bathrooms/30b-Bathrooms.jpg",
  "gallery/homepage/Bathrooms/31-Bathrooms.jpg",
  "gallery/homepage/Bathrooms/33-Bathrooms.jpg",
  "gallery/homepage/Bathrooms/34-Bathrooms.jpg",
];

export const kitchenPhotos = [
  "gallery/homepage/Kitchens/21-Kitchens.jpg",
  "gallery/homepage/Kitchens/18-Kitchens.jpg",
  "gallery/homepage/Kitchens/19-Kitchens.jpg",
  "gallery/homepage/Kitchens/20-Kitchens.jpg",
  "gallery/homepage/Kitchens/23-Kitchens.jpg",
  "gallery/homepage/Kitchens/17-Kitchens.jpg",
];

export const indoorPhotos = [
  "gallery/homepage/IndoorSpaces/28-Indoor-Spaces.jpg",
  "gallery/homepage/IndoorSpaces/27-Indoor-Spaces.jpg",
  "gallery/homepage/IndoorSpaces/25-Indoor-Spaces.jpg",
  "gallery/homepage/IndoorSpaces/24-Indoor-Spaces.jpg",
  "gallery/homepage/IndoorSpaces/26-Indoor-Spaces.jpg",
  "gallery/homepage/IndoorSpaces/29-Indoor-Spaces.jpg",
];

export const outdoorPhotos = [
  "gallery/homepage/OutdoorSpaces/43-Outdoor-Spaces.JPG",
  "gallery/homepage/OutdoorSpaces/38-Outdoor-Spaces.jpg",
  "gallery/homepage/OutdoorSpaces/41-Outdoor-Spaces.jpg",
  "gallery/homepage/OutdoorSpaces/42-Outdoor-Spaces.jpg",
];

export const storagePhotos = [
  "gallery/homepage/StorageSolutions/12-Storage-Solutions.jpg",
  "gallery/homepage/StorageSolutions/11-Storage-Solutions.jpg",
  "gallery/homepage/StorageSolutions/10-Storage-Solutions.jpg",
  "gallery/homepage/StorageSolutions/16-Storage-Solutions.jpg",
  "gallery/homepage/StorageSolutions/15-Storage-Solutions.jpg",
  "gallery/homepage/StorageSolutions/09-Storage-Solutions.jpg",
];

export const homePhotos = [heroPhoto];

export const servicePhotos = {
  custom: heroPhoto,
  remodel: "gallery/homepage/Kitchens/21-Kitchens.jpg",
  bath: "gallery/homepage/Bathrooms/32-Bathrooms.jpg",
};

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

/** Residential rooms first, then storage. Showroom shots stay out of the gallery. */
export const allPhotos = [
  ...weave([[heroPhoto], kitchenPhotos, bathroomPhotos, outdoorPhotos, indoorPhotos]),
  ...storagePhotos,
];

export function photoLabel(file: string) {
  if (file.includes("/Kitchens/")) return "Kitchen";
  if (file.includes("/Bathrooms/")) return "Bathroom";
  if (file.includes("/IndoorSpaces/")) return "Indoor room";
  if (file.includes("/OutdoorSpaces/")) return "Outdoor space";
  if (file.includes("/StorageSolutions/")) return "Storage";
  if (file === heroPhoto) return "Custom home";
  return "Project";
}

/** Kept so the unused slider module still typechecks. Not shown on the homepage. */
export const slides = [heroPhoto];
