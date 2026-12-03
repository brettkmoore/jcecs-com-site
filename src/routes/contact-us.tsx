import { createFileRoute } from "@tanstack/react-router";
import { InquiryForm } from "@/components/inquiry-form";
import { PageBanner } from "@/components/page-banner";
import { SiteFrame } from "@/components/site-frame";
import { LICENSE, media, pageBanners, pageMeta } from "@/lib/site";

export const Route = createFileRoute("/contact-us")({
  head: () => ({ meta: pageMeta("Contact Us – JC Enterprises", "/contact-us") }),
  component: Contact,
});

function Contact() {
  return (
    <SiteFrame>
      <PageBanner image={media(pageBanners.contact)} kicker="Bellevue" title="Contact Us" />
      <div id="container">
        <p>Discover why JC Enterprises is the essence of what a luxury homebuilder should be.</p>
        <p>
          Bellevue, Washington
          <br />
          Phone: (425) 643-7986
          <br />
          Fax: (425) 562-6904
          <br />
          1489 130th Ave NE #2398, Bellevue, WA 98005
          <br />
          Open : Mon-Fri 7am-4pm
          <br />
          Contractor License # {LICENSE}
        </p>
        <InquiryForm source="contact" showSubject />
      </div>
    </SiteFrame>
  );
}
