import { createFileRoute, Link } from "@tanstack/react-router";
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
        <aside className="offer-callout">
          <h2>Free buildability analysis</h2>
          <p>Thinking about a remodel or addition? See the factors that usually shape the work. No email needed to try it.</p>
          <Link className="btn" to="/can-we-build">
            Start the free analysis
          </Link>
        </aside>
      </div>
    </SiteFrame>
  );
}
