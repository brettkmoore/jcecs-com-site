export type BeforeAfterPair = {
  id: string;
  category: "kitchens" | "bathrooms" | "indoor" | "outdoor-kitchens";
  title?: string;
  before: { src: string; alt: string; width: number; height: number };
  after: { src: string; alt: string; width: number; height: number };
};

const dir = "gallery/before-after";

function pair(
  id: string,
  category: BeforeAfterPair["category"],
  title: string,
  width: number,
  height: number,
  beforeAlt: string,
  afterAlt: string,
): BeforeAfterPair {
  return {
    id,
    category,
    title,
    before: { src: `${dir}/${id}-before.webp`, alt: beforeAlt, width, height },
    after: { src: `${dir}/${id}-after.webp`, alt: afterAlt, width, height },
  };
}

/**
 * Pairs were matched by Give Web Design from room layout and JC's own old labels. Cindy Hurtt's
 * labels, when they arrive, replace or extend this list. Most archive pairs are older, smaller
 * photos and the camera angle is not always identical.
 */
export const beforeAfterPairs: BeforeAfterPair[] = [
  pair(
    "stoecker-kitchen",
    "kitchens",
    "Kitchen remodel",
    1600,
    1200,
    "Dated kitchen with yellow walls, orange-brown wood cabinets and open shelving, before the remodel",
    "Remodeled kitchen with dark flat-panel cabinets, a steel hood, a stainless range and a quartz island",
  ),
  pair(
    "legacy-kitchen",
    "kitchens",
    "Vaulted-ceiling kitchen remodel",
    547,
    396,
    "Kitchen with white fluted cabinets, a striped island and a tile floor, during the remodel",
    "Remodeled kitchen with wood cabinets, a stainless hood and range, and dark counters under a vaulted ceiling",
  ),
  pair(
    "seattle-kitchen-dining",
    "kitchens",
    "Kitchen and dining remodel",
    800,
    533,
    "Light kitchen and dining area with a folding table and a sliding glass door, before the remodel",
    "Remodeled kitchen with dark wood cabinets, glass uppers, a long counter with blue chairs and a sliding glass door",
  ),
  pair(
    "seattle-kitchen-l-shape",
    "kitchens",
    "L-shaped kitchen remodel",
    640,
    457,
    "Cream kitchen with granite counters and a window over the sink, before the remodel",
    "Remodeled L-shaped kitchen with flat-panel cabinets, a white glass upper wall and a window over the sink",
  ),
  pair(
    "seattle-curved-stair",
    "indoor",
    "Curved staircase remodel",
    583,
    530,
    "Curved staircase with carpeted treads, a white railing and a glass-block wall, before the remodel",
    "Curved staircase with refinished dark treads and a glass-block wall, after the remodel",
  ),
  pair(
    "legacy-stair",
    "indoor",
    "Staircase refinish",
    518,
    365,
    "Staircase with worn red-brown carpeted treads and a cream handrail, before the refinish",
    "Staircase with refinished wood treads, a dark handrail and wall sconces",
  ),
  pair(
    "legacy-great-room",
    "indoor",
    "Open great room remodel",
    552,
    394,
    "Open room with a tile floor, round columns and a curved ceiling soffit, during the remodel",
    "Remodeled open room with hardwood floors, a curved ceiling soffit with cove lighting and a dining table",
  ),
];
