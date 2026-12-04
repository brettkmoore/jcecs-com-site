import { createFileRoute } from "@tanstack/react-router";
import { BeforeAfterSlider } from "@/components/before-after-slider";
import { SiteFrame } from "@/components/site-frame";
import { pageMeta } from "@/lib/site";

const demoBefore = {
  src: "gallery/homepage/Kitchens/classic-kitchen-island-seating.webp",
  alt: "Classic kitchen with an island and seating, an existing JC Enterprises gallery photo used only to demo the slider.",
  width: 900,
  height: 590,
};

const demoAfter = {
  src: "gallery/homepage/Kitchens/white-kitchen-with-range-and-island.webp",
  alt: "White kitchen with a range and island, an existing JC Enterprises gallery photo used only to demo the slider.",
  width: 1024,
  height: 682,
};

export const Route = createFileRoute("/before-after-demo")({
  head: () => ({
    meta: [
      ...pageMeta(
        "Before and after slider demo – JC Enterprises",
        "/before-after-demo",
        "Component demo of the before and after slider. These are existing gallery photos, not a client project.",
      ),
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <SiteFrame>
      <div id="container">
        <h1>Before and after slider</h1>
        <p>
          Component demo. These two photos are existing gallery images used to test the control.
          They are not a client before-and-after.
        </p>
        <BeforeAfterSlider before={demoBefore} after={demoAfter} />
      </div>
    </SiteFrame>
  );
}
