import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/page-banner";
import { SiteFrame } from "@/components/site-frame";
import { media, pageBanners, pageMeta } from "@/lib/site";

export const Route = createFileRoute("/why-us")({
  head: () => ({ meta: pageMeta("Why Us – JC Enterprises", "/why-us") }),
  component: Why,
});

function Why() {
  return (
    <SiteFrame>
      <PageBanner image={media(pageBanners.why)} kicker="Clients" title="Why Us" />
      <div id="container">
        <p>
          The JC Enterprises experience is best told by our clients throughout the years. In fact,
          we rely on referrals as a significant component of our business.
        </p>
        <p>
          Many of our clients have been with us for years completing their home’s design and ongoing
          maintenance. On the testimony page you will get a sense of how our clients feel about JC
          Enterprises and its services. We feel honored to be a part of their story.
        </p>
        <div className="quotes">
          <blockquote>
            JC Enterprises has done a number of projects for us over the last seven years and they
            have always exceeded our expectations. They're master craftsmen, incredibly responsive
            and extraordinarily professional. They collaborated with us every step of the way and
            were remarkable in bringing the vision we had for our home to life. Perhaps best of all
            we have had very positive experiences with every JC team member who has ever worked on
            our home (and there have been dozens over the years). They are a first class
            organization. "
            <footer>Mark Fanning, Client</footer>
          </blockquote>
          <blockquote>
            We want to thank you for resolving the problem with our shower fixture. Gerard did
            meticulous work in making the needed repair. As always, JC Enterprises has delivered a
            quality result. Over the nearly 18 years that we have dealt with JC Enterprises, your
            company has constantly provided the highest quality of workmanship and integrity. We've
            always known that we could count on you to take care of any problems after the job was
            done. We really appreciate that. Consequently, we've always felt quite confident in
            referring you to friends for their remodeling projects. It's a pleasure to work with
            your entire team.
            <footer>Ronald Kaufman, Client</footer>
          </blockquote>
          <blockquote>
            I have enjoyed working with JC Enterprises for almost 10 years now. JC is definitely in
            our top tier of clients and networking with you is a no brainer. I have given Carl’s
            name out to clients recently considering a remodel.
            <footer>Paul Valley, Organized Spaces</footer>
          </blockquote>
        </div>
      </div>
    </SiteFrame>
  );
}
