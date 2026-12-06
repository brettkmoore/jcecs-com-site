import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFrame } from "@/components/site-frame";
import { PortfolioFilter } from "@/components/portfolio-filter";
import { InquiryForm } from "@/components/inquiry-form";
import { heroPhoto, heroPhotoLarge, heroPhotoSmall, LICENSE, media, pageBanners, pageMeta, photoLabel, servicePhotos } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta("JC Enterprises – Custom Home Builder in Bellevue & the Eastside", "/"),
    links: [
      {
        rel: "preload",
        as: "image",
        href: media(heroPhoto),
        imageSrcSet: `${media(heroPhotoSmall)} 1280w, ${media(heroPhoto)} 2560w, ${media(heroPhotoLarge)} 3200w`,
        imageSizes: "100vw",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteFrame home>
      <section className="stage">
        <img
          src={media(heroPhoto)}
          srcSet={`${media(heroPhotoSmall)} 1280w, ${media(heroPhoto)} 2560w, ${media(heroPhotoLarge)} 3200w`}
          sizes="100vw"
          width={2560}
          height={1707}
          fetchPriority="high"
          decoding="async"
          alt={photoLabel(heroPhoto)}
        />
        <div className="stage-copy">
          <p className="eyebrow">Bellevue · Eastside · Snoqualmie Valley</p>
          <h1>Seattle’s premier home builder and remodeler since 1984</h1>
          <p>Custom homes, remodels, and the care that follows.</p>
          <div className="stage-actions">
            <Link className="btn" to="/jc-gallery" search={{ filter: "all" }}>
              View the work
            </Link>
            <Link className="btn btn-ghost" to="/contact-us">
              Start a conversation
            </Link>
            <Link className="btn btn-ghost" to="/can-we-build">
              Free buildability analysis
            </Link>
          </div>
        </div>
      </section>

      <section className="proof" aria-label="Credentials">
        <div>
          <strong>1984</strong>
          <span>Building on the Eastside</span>
        </div>
        <div>
          <strong>1,250+</strong>
          <span>Projects completed</span>
        </div>
        <div>
          <strong>{LICENSE}</strong>
          <span>Washington L&I license</span>
        </div>
        <div>
          <strong>One call</strong>
          <span>Build, remodel, maintain</span>
        </div>
      </section>

      <section className="section intro">
        <div>
          <p className="eyebrow">JC Enterprises</p>
          <h2>A builder you keep.</h2>
          <p>
            We specialize in complete construction and tear-down, renovation, remodeling, and
            maintenance of select properties across Bellevue, Hunts Point, Medina, Kirkland, and
            the Snoqualmie Valley.
          </p>
          <p>
            Whether you are wishing for a particular living space or simply need the various tasks
            of a home looked after, the same crew stays with the house.
          </p>
          <Link className="text-link" to="/about-us">
            About the company
          </Link>
        </div>
        <img
          src={media(servicePhotos.remodel)}
          alt={photoLabel(servicePhotos.remodel)}
          width={3}
          height={2}
          loading="lazy"
          decoding="async"
          sizes="(max-width: 900px) 100vw, 50vw"
        />
      </section>

      <section className="section">
        <div className="section-head">
          <p className="eyebrow">Services</p>
          <h2>What we build</h2>
        </div>
        <div className="mosaic">
          <Link className="tile tile-tall" to="/luxury-custom-builds">
            <img
              src={media(servicePhotos.custom)}
              alt={photoLabel(servicePhotos.custom)}
              width={3}
              height={2}
              loading="lazy"
              decoding="async"
              sizes="(max-width: 900px) 100vw, 50vw"
            />
            <span>
              Custom homes
              <small>New builds and estates</small>
            </span>
          </Link>
          <Link className="tile" to="/remodeling-and-renovations">
            <img
              src={media(pageBanners.remodel)}
              alt={photoLabel(pageBanners.remodel)}
              width={3}
              height={2}
              loading="lazy"
              decoding="async"
              sizes="(max-width: 900px) 100vw, 33vw"
            />
            <span>
              Remodels
              <small>Kitchens, additions, whole houses</small>
            </span>
          </Link>
          <Link className="tile" to="/dream-bathroom">
            <img
              src={media(servicePhotos.bath)}
              alt={photoLabel(servicePhotos.bath)}
              width={3}
              height={2}
              loading="lazy"
              decoding="async"
              sizes="(max-width: 900px) 100vw, 33vw"
            />
            <span>
              Bathrooms
              <small>The room clients ask for most</small>
            </span>
          </Link>
        </div>
        <p className="aside-note">
          Already in the house?{" "}
          <Link to="/maintenance">Maintenance</Link> is the same team, after the keys.
        </p>
      </section>

      <section className="section">
        <div className="section-head">
          <p className="eyebrow">Portfolio</p>
          <h2>Selected work</h2>
          <Link className="text-link" to="/jc-gallery" search={{ filter: "all" }}>
            All projects
          </Link>
        </div>
        <PortfolioFilter limit={9} />
      </section>

      <section className="band">
        <div className="section">
          <div className="section-head">
            <p className="eyebrow">How it goes</p>
            <h2>A clear build, not a pile of trades.</h2>
          </div>
          <ol className="process">
            <li>
              <span>01</span>
              <h3>Conversation</h3>
              <p>We walk the house or the lot and talk about how you actually live in it.</p>
            </li>
            <li>
              <span>02</span>
              <h3>Scope</h3>
              <p>Selections, sequence, and a number you can hold us to before work starts.</p>
            </li>
            <li>
              <span>03</span>
              <h3>Build</h3>
              <p>One crew, from framing and finish through the last fixture.</p>
            </li>
            <li>
              <span>04</span>
              <h3>Care</h3>
              <p>Clients stay for years. The same phone number still answers.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <p className="eyebrow">Clients</p>
          <h2>In their words</h2>
        </div>
        <div className="quotes">
          <blockquote>
            <p>
              JC Enterprises has done a number of projects for us over the last seven years and they
              have always exceeded our expectations. They’re master craftsmen, incredibly responsive
              and extraordinarily professional.
            </p>
            <footer>Mark Fanning, client</footer>
          </blockquote>
          <blockquote>
            <p>
              Over the nearly 18 years that we have dealt with JC Enterprises, your company has
              constantly provided the highest quality of workmanship and integrity. We’ve always
              known that we could count on you after the job was done.
            </p>
            <footer>Ronald Kaufman, client</footer>
          </blockquote>
          <blockquote>
            <p>
              I have enjoyed working with JC Enterprises for almost 10 years now. JC is definitely in
              our top tier of clients. I have given Carl’s name out to clients recently considering a
              remodel.
            </p>
            <footer>Paul Valley, Organized Spaces</footer>
          </blockquote>
        </div>
      </section>

      <section className="section offer-band">
        <p className="eyebrow">Your lot</p>
        <h2>Free buildability analysis</h2>
        <p>Tell us about the property and see what typically decides what can be built there.</p>
        <p>The on-screen checklist is free. No email is needed to try it.</p>
        <Link className="btn" to="/can-we-build">
          Start the free analysis
        </Link>
      </section>

      <section className="consult">
        <div className="section consult-grid">
          <div>
            <p className="eyebrow">Bellevue</p>
            <h2>Tell us about the house.</h2>
            <p>
              1489 130th Ave NE #2398, Bellevue, WA 98005
              <br />
              (425) 643-7986 · Mon–Fri, 7am–4pm
              <br />
              License #{LICENSE}
            </p>
          </div>
          <InquiryForm
            source="homepage"
            messageLabel="What are you considering?"
            messageRequired
          />
        </div>
      </section>
    </SiteFrame>
  );
}
