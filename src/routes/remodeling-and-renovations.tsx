import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/page-banner";
import { PortfolioFilter } from "@/components/portfolio-filter";
import { SiteFrame } from "@/components/site-frame";
import { media, pageBanners, pageMeta } from "@/lib/site";

export const Route = createFileRoute("/remodeling-and-renovations")({
  head: () => ({ meta: pageMeta("Remodeling and Renovations – JC Enterprises", "/remodeling-and-renovations") }),
  component: Page,
});

function Page() {
  return (
    <SiteFrame>
      <PageBanner image={media(pageBanners.remodel)} kicker="Remodels" title="Remodeling and Renovations" />
      <div id="container">
        <p>
          Have you been thinking about a remodeling project for your business or home? Do you have
          plans to update your home's feel and design? Find out why you should choose JC Enterprises
          for your next remodel project.
        </p>
        <PortfolioFilter initial="kitchens" />
      </div>
    </SiteFrame>
  );
}
