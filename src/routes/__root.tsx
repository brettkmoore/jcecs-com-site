import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { ConsentBanner } from "@/components/consent-banner";
import { AnalyticsListener } from "@/components/analytics-listener";
import { ogImage, ogImageAlt, siteDescription, siteUrl } from "@/lib/site";

import appCss from "../styles.css?url";

const defaultTitle = "JC Enterprises – Seattle's Premier Home Builder & Remodeler Since 1984";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["GeneralContractor", "HomeAndConstructionBusiness"],
  name: "JC Enterprises Construction Services",
  alternateName: "Sound Land Development dba JC Enterprises Construction",
  url: "https://www.jcecs.com/",
  telephone: "+1-425-643-7986",
  faxNumber: "+1-425-562-6904",
  email: "jcestimates@jcecs.com",
  image: "https://www.jcecs.com/images/logo.png",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1489 130th Ave NE #2398",
    addressLocality: "Bellevue",
    addressRegion: "WA",
    postalCode: "98005",
    addressCountry: "US",
  },
  areaServed: ["Bellevue", "Hunts Point", "Medina", "Kirkland", "Snoqualmie Valley", "Seattle"],
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "license",
    identifier: "JCENTEC875JQ",
    recognizedBy: {
      "@type": "GovernmentOrganization",
      name: "Washington State Department of Labor & Industries",
    },
  },
};

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: defaultTitle },
      {
        name: "description",
        content: siteDescription,
      },
      { name: "robots", content: "noindex, nofollow" },
      { name: "theme-color", content: "#141311" },
      { property: "og:title", content: defaultTitle },
      { property: "og:description", content: siteDescription },
      { property: "og:url", content: `${siteUrl}/` },
      { property: "og:image", content: ogImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: ogImageAlt },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "JC Enterprises" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: defaultTitle },
      { name: "twitter:description", content: siteDescription },
      { name: "twitter:image", content: ogImage },
    ],
    links: [
      { rel: "icon", href: "/images/wix/05a926_ebb111416e6841a5bf276ffa9a1b322c.png" },
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Outfit:wght@300;400;500;600&display=swap" },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(jsonLd),
      },
    ],
  }),
  component: () => (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <ConsentBanner />
        <AnalyticsListener />
        <Scripts />
      </body>
    </html>
  ),
});
