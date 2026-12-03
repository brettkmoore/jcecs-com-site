import { createFileRoute, Link } from "@tanstack/react-router";
import { PageBanner } from "@/components/page-banner";
import { SiteFrame } from "@/components/site-frame";
import { media, pageBanners, pageMeta } from "@/lib/site";

export const Route = createFileRoute("/what-we-do")({
  head: () => ({ meta: pageMeta("What We Do – JC Enterprises", "/what-we-do") }),
  component: What,
});

function What() {
  return (
    <SiteFrame>
      <PageBanner image={media(pageBanners.services)} kicker="Services" title="What We Do" />
      <div id="container">
        <p>
          We specialize in complete construction and tear down, renovation, remodeling, and
          maintenance of select properties.
        </p>
        <p>
          Whether you are wishing for a special living space or simply need help maintaining the
          various tasks of your home, our skilled staff will provide exceptional care.
        </p>
        <p>
          We offer luxury custom builds, remodeling and renovations, maintenance, and creation of
          your dream bathroom.
        </p>
        <div className="cards">
          <article>
            <h2>Luxury Custom Builds</h2>
            <p>
              With over two decades of experience building homes in the greater Seattle area, JC
              Enterprises takes the ordinary to the extraordinary! We have refined the art of home
              building to a precise, sculpted, and effortless process.
            </p>
            <Link className="btn" to="/luxury-custom-builds">
              Learn more
            </Link>
          </article>
          <article>
            <h2>Remodels & Restoration</h2>
            <p>
              Have you been thinking about a remodeling project for your business or home? Do you
              have plans to update your home's feel and design? Find out why you should choose JC
              Enterprises for your next remodel project.
            </p>
            <Link className="btn" to="/remodeling-and-renovations">
              Learn more
            </Link>
          </article>
          <article>
            <h2>Maintenance</h2>
            <p>
              Your home is one of the largest investments of your life. With so many different
              issues, is there truly just one place you can call to take care of them all? Yes. JC
              Enterprises is your full service, luxury building company.
            </p>
            <Link className="btn" to="/maintenance">
              Learn more
            </Link>
          </article>
        </div>
      </div>
    </SiteFrame>
  );
}
