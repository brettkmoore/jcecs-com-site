import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/page-banner";
import { PortfolioFilter } from "@/components/portfolio-filter";
import { SiteFrame } from "@/components/site-frame";
import { media, pageBanners } from "@/lib/site";

export const Route = createFileRoute("/jc-gallery")({
  head: () => ({ meta: [{ title: "Work – JC Enterprises" }] }),
  component: Gallery,
});

function Gallery() {
  return (
    <SiteFrame>
      <PageBanner image={media(pageBanners.gallery)} kicker="Portfolio" title="Selected work" />
      <div id="container">
        <p className="lede">
          Finished rooms and houses from the JC Enterprises archive.
          <br />
          Filter by the room, or look through the whole set.
        </p>
        <PortfolioFilter />
      </div>
    </SiteFrame>
  );
}