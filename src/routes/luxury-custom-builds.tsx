import { createFileRoute } from "@tanstack/react-router";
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
      </div>
    </SiteFrame>
  );
}
