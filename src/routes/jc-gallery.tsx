import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/page-banner";
import { PortfolioFilter } from "@/components/portfolio-filter";
import { SiteFrame } from "@/components/site-frame";
import { media, pageBanners, pageMeta } from "@/lib/site";

const galleryFilters = [
  "all",
  "kitchens",
  "bathrooms",
  "indoor",
  "outdoor",
  "decks",
  "outdoor-kitchens",
  "pools",
  "storage",
  "home",
  "commercial",
] as const;

export type GalleryFilter = (typeof galleryFilters)[number];

function isGalleryFilter(value: unknown): value is GalleryFilter {
  return typeof value === "string" && (galleryFilters as readonly string[]).includes(value);
}

export const Route = createFileRoute("/jc-gallery")({
  validateSearch: (search: Record<string, unknown>): { filter: GalleryFilter } => ({
    filter: isGalleryFilter(search.filter) ? search.filter : "all",
  }),
  head: () => ({ meta: pageMeta("Work – JC Enterprises", "/jc-gallery") }),
  component: Gallery,
});

function Gallery() {
  const { filter } = Route.useSearch();
  return (
    <SiteFrame>
      <PageBanner image={media(pageBanners.gallery)} kicker="Portfolio" title="Selected work" />
      <div id="container">
        <p className="lede">
          Finished rooms and houses from the JC Enterprises archive.
          <br />
          Filter by the room, or look through the whole set.
        </p>
        <PortfolioFilter key={filter} initial={filter} />
      </div>
    </SiteFrame>
  );
}