import { createFileRoute, Link } from "@tanstack/react-router";
import { PageBanner } from "@/components/page-banner";
import { PortfolioFilter } from "@/components/portfolio-filter";
import { SiteFrame } from "@/components/site-frame";
import { media, pageBanners, pageMeta } from "@/lib/site";

export const Route = createFileRoute("/luxury-custom-builds")({
  head: () => ({ meta: pageMeta("Luxury Custom Builds – JC Enterprises", "/luxury-custom-builds") }),
  component: Page,
});

function Page() {
  return (
    <SiteFrame>
      <PageBanner image={media(pageBanners.custom)} kicker="Custom homes" title="Luxury Custom Builds" />
      <div id="container">
        <p>
          With over two decades of experience building homes in the greater Seattle area, JC
          Enterprises takes the ordinary to the extraordinary! We have refined the art of home
          building to a precise, sculpted, and effortless process.
        </p>
        <PortfolioFilter />
        <aside className="offer-callout">
          <h2>Free buildability analysis</h2>
          <p>Planning a new home on a lot? See what usually decides what can be built there. No email needed to try it.</p>
          <Link className="btn" to="/can-we-build">
            Start the free analysis
          </Link>
        </aside>
      </div>
    </SiteFrame>
  );
}
