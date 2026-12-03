import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/page-banner";
import { SiteFrame } from "@/components/site-frame";
import { bathroomPhotos, media, pageMeta, photoLabel, servicePhotos } from "@/lib/site";

export const Route = createFileRoute("/dream-bathroom")({
  head: () => ({ meta: pageMeta("Creating Your Dream Bathroom – JC Enterprises", "/dream-bathroom") }),
  component: Page,
});

function Page() {
  return (
    <SiteFrame>
      <PageBanner
        image={media(servicePhotos.bath)}
        kicker="Bathrooms"
        title="Creating Your Dream Bathroom"
      />
      <div id="container">
        <p>
          We offer luxury custom builds, remodeling and renovations, maintenance, and creation of
          your dream bathroom.
        </p>
        <div className="grid">
          {bathroomPhotos.map((file) => (
            <img key={file} src={media(file)} alt={photoLabel(file)} />
          ))}
        </div>
      </div>
    </SiteFrame>
  );
}
