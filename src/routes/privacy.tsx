import { createFileRoute } from "@tanstack/react-router";
import { SiteFrame } from "@/components/site-frame";
import { pageMeta } from "@/lib/site";
import { openConsentSettings } from "@/lib/consent";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: pageMeta("Privacy notice – JC Enterprises", "/privacy") }),
  component: Page,
});

function Page() {
  return (
    <SiteFrame>
      <div id="container">
        <p className="eyebrow">Privacy</p>
        <h1>Privacy notice</h1>
        <p>
          JC Enterprises Construction Services is a custom home builder in Bellevue, Washington. Our
          office is at 1489 130th Ave NE #2398, Bellevue, WA 98005. You can reach us at (425)
          643-7986 or jcestimates@jcecs.com.
        </p>
        <p>
          This notice explains what this website collects, why we collect it, and the choices you
          have. It covers the free buildability analysis, the contact forms, and the optional
          measurement cookies.
        </p>
        <p>
          If you use the free buildability analysis or a contact form, we collect the words you
          type. That can include your name, email, phone if you give one, and your answers about
          the property and the project. We also keep the campaign codes from the link you used, such
          as a mailer code, so we know which note you responded to. We do not look up your parcel
          automatically on this page.
        </p>
        <p>
          The answers you type stay in this browser until you email the report or start over. We
          use them to build the checklist you see and, if you ask, to email that same checklist to
          you and to the office. Sending the report is optional. You can read the analysis on the
          screen and call us instead. There is no newsletter signup and no pre-checked marketing
          box.
        </p>
        <p>
          If you accept cookies, we also collect basic usage data and advertising measurement
          through Google Analytics, Google Ads, and Meta. Those tools can see which pages you
          opened and whether you started or finished the analysis. We do not send them your name,
          email, phone, or street address. If you decline cookies, those tools do not load and we
          do not set tracking cookies. If your browser sends a Global Privacy Control signal, we
          treat that as a decline unless you later choose Accept in Cookie settings.
        </p>
        <p>
          We use this information to send the analysis you asked for, to reply about your project,
          and, only if you accept cookies, to measure and improve our advertising. Carl or Cindy
          follow up during office hours. Email is delivered by our email service. Google and Meta
          process usage and ad data only if you accept cookies. We do not sell your information.
        </p>
        <p>
          To ask for a copy of what we hold, or to ask us to delete it, call (425) 643-7986 or email
          jcestimates@jcecs.com. To change your cookie choice at any time, use{" "}
          <button type="button" className="text-button" onClick={() => openConsentSettings()}>
            Cookie settings
          </button>
          .
        </p>
        <p>Last updated: December 6, 2026.</p>
      </div>
    </SiteFrame>
  );
}
