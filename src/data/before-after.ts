export type BeforeAfterPair = {
  id: string;
  category: "kitchens" | "bathrooms" | "indoor" | "outdoor-kitchens";
  title?: string;
  before: { src: string; alt: string; width: number; height: number };
  after: { src: string; alt: string; width: number; height: number };
};

/** Empty until client before/after photos are confirmed. Do not add pairs here for the demo. */
export const beforeAfterPairs: BeforeAfterPair[] = [];
