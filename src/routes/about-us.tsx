import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/page-banner";
import { SiteFrame } from "@/components/site-frame";
import { LICENSE, media, pageBanners, pageMeta } from "@/lib/site";

export const Route = createFileRoute("/about-us")({
  head: () => ({ meta: pageMeta("About Us – JC Enterprises", "/about-us") }),
  component: About,
});

function About() {
  return (
    <SiteFrame>
      <PageBanner image={media(pageBanners.about)} kicker="Since 1984" title="About Us" />
      <div id="container">
        <p>Seattle’s premier home builder and remodeler since 1984</p>
        <p>
          We specialize in complete construction and tear down, renovation, remodeling, and
          maintenance of select properties.
        </p>
        <p>
          Whether you are wishing for a special living space or simply need help maintaining the
          various tasks of your home, our skilled staff will provide exceptional care.
        </p>
        <p>Discover why JC Enterprises is the essence of what a luxury homebuilder should be.</p>
        <p>
          1489 130th Ave NE #2398, Bellevue, WA 98005
          <br />
          (425) 643-7986
          <br />
          Contractor License # {LICENSE}
        </p>
      </div>
    </SiteFrame>
  );
}
