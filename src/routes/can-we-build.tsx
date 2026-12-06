import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFrame } from "@/components/site-frame";
import { Wizard } from "@/components/can-we-build/wizard";
import { FOLLOW_UP_PROMISE, OFFER_NAME } from "@/data/can-we-build";
import { LICENSE, media, pageBanners, pageMeta } from "@/lib/site";

const COVERS = [
  "Setbacks, lot coverage and height: the rules that shape the footprint",
  "Critical areas: slopes, wetlands, streams, shoreline",
  "Utilities: sewer or septic, water, power",
  "Access: driveway, easements, shared roads",
  "Permitting path and likely lead times",
  "What could change the budget",
];

export const Route = createFileRoute("/can-we-build")({
  head: () => ({
    meta: pageMeta("Free Buildability Analysis – JC Enterprises", "/can-we-build"),
  }),
  component: Page,
});

function Page() {
  return (
    <SiteFrame>
      <section className="land-hero">
        <img
          src={media(pageBanners.custom)}
          alt=""
          width={3}
          height={2}
          decoding="async"
        />
        <div className="land-hero-copy">
          <p className="eyebrow">Bellevue · Eastside · Seattle</p>
          <h1>Find out what you can build on your lot.</h1>
          <p>
            Start with a {OFFER_NAME}. Tell us about your property and project, see what typically
            decides what can be built there, and have the report sent to you if you want it.
          </p>
          <p className="offer-line">Free. No email needed to try it. No obligation.</p>
          <div className="stage-actions">
            <a className="btn" href="#analysis" onClick={() => document.getElementById("step-heading")?.focus()}>
              Start the free analysis
            </a>
          </div>
          <p>
            <a href="tel:+14256437986">Prefer to talk? Call (425) 643-7986.</a>
          </p>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">The checklist</p>
        <h2>What the analysis covers</h2>
        <ul className="brass-list">
          {COVERS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          This is a checklist built from your answers, not a survey or a zoning determination. Carl
          and Cindy confirm the specifics for your lot.
        </p>
      </section>

      <section className="section wizard-wrap">
        <Wizard />
      </section>

      <section className="section">
        <p className="eyebrow">The path</p>
        <h2>How it works</h2>
        <ol className="steps">
          <li>Tell us about the property.</li>
          <li>See the factors that apply.</li>
          <li>Get the report by email, if you want it, and we confirm the specifics with you.</li>
        </ol>
      </section>

      <section className="proof" aria-label="Credentials">
        <div>
          <strong>1984</strong>
          <span>Building on the Eastside</span>
        </div>
        <div>
          <strong>{LICENSE}</strong>
          <span>Washington L&I license</span>
        </div>
        <div>
          <strong>Bellevue</strong>
          <span>1489 130th Ave NE #2398</span>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">Questions</p>
        <h2>Before you start</h2>
        <div className="faqs">
          <details>
            <summary>Is it really free?</summary>
            <p>
              The on-screen analysis is free and does not ask for an email. JC’s follow-up on your
              lot is no cost and no obligation.
            </p>
          </details>
          <details>
            <summary>Do I need to own the land?</summary>
            <p>
              No. You can describe a lot you own, a home you may remodel, or a property you are
              thinking of buying.
            </p>
          </details>
          <details>
            <summary>Is this a zoning determination?</summary>
            <p>
              No. It is a checklist built from your answers. It is not a survey, a zoning
              determination, or a permit review.
            </p>
          </details>
          <details>
            <summary>What do you do with my information?</summary>
            <p>
              We use it to send the report, if you ask for one, and to respond about your project.
              We do not sell it. Read the <Link to="/privacy">privacy notice</Link>.
            </p>
          </details>
          <details>
            <summary>Do you build outside Seattle and the Eastside?</summary>
            <p>
              JC works in Bellevue, Hunts Point, Medina, Kirkland, the Snoqualmie Valley, and
              Seattle. If your property is somewhere else, ask us and we will tell you honestly if
              it is outside our range.
            </p>
          </details>
          <details>
            <summary>How long until I hear from you?</summary>
            <p>{FOLLOW_UP_PROMISE}</p>
          </details>
        </div>
      </section>

      <section className="section offer-band">
        <h2>Free buildability analysis</h2>
        <p>See what typically decides what can be built on your property. No email needed to try it.</p>
        <a className="btn" href="#analysis">
          Start the free analysis
        </a>
      </section>
    </SiteFrame>
  );
}
