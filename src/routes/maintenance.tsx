import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/page-banner";
import { SiteFrame } from "@/components/site-frame";
import { media, pageBanners, pageMeta } from "@/lib/site";

export const Route = createFileRoute("/maintenance")({
  head: () => ({ meta: pageMeta("Maintenance – JC Enterprises", "/maintenance") }),
  component: Page,
});

function Page() {
  return (
    <SiteFrame>
      <PageBanner image={media(pageBanners.maintenance)} kicker="After the build" title="Maintenance" />
      <div id="container">
        <p>
          Your home is one of the largest investments of your life. With so many different issues,
          is there truly just one place you can call to take care of them all? Yes. JC Enterprises
          is your full service, luxury building company.
        </p>
      </div>
    </SiteFrame>
  );
}
