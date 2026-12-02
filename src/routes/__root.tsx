import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";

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
      { title: "JC Enterprises – Seattle's Premier Home Builder & Remodeler Since 1984" },
      {
        name: "description",
        content:
          "Seattle's premier home builder and remodeler since 1984. Luxury custom builds, remodeling and renovations, maintenance, and creation of your dream bathroom.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { name: "theme-color", content: "#141311" },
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
        <Scripts />
      </body>
    </html>
  ),
});
