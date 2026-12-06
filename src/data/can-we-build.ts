export const FOLLOW_UP_PROMISE =
  "Carl or Cindy will follow up during office hours, Monday to Friday, 7am to 4pm.";

export const OFFER_NAME = "free buildability analysis";

export const PROJECT_TYPES = [
  { id: "new-home", label: "New custom home on land I own" },
  { id: "teardown", label: "Tear down and rebuild" },
  { id: "remodel", label: "Major remodel or renovation" },
  { id: "addition", label: "Addition" },
  { id: "deck", label: "Deck or outdoor living" },
  { id: "outdoor-kitchen", label: "Outdoor kitchen" },
  { id: "unsure", label: "Not sure yet" },
] as const;

export const AREAS = [
  { id: "bellevue", label: "Bellevue", kind: "city" },
  { id: "medina", label: "Medina", kind: "city" },
  { id: "hunts-point", label: "Hunts Point", kind: "city" },
  { id: "clyde-hill", label: "Clyde Hill", kind: "city" },
  { id: "yarrow-point", label: "Yarrow Point", kind: "city" },
  { id: "kirkland", label: "Kirkland", kind: "city" },
  { id: "mercer-island", label: "Mercer Island", kind: "city" },
  { id: "redmond", label: "Redmond", kind: "city" },
  { id: "sammamish", label: "Sammamish", kind: "city" },
  { id: "issaquah", label: "Issaquah", kind: "city" },
  { id: "snoqualmie-valley", label: "Snoqualmie Valley (Snoqualmie, North Bend, Fall City, Carnation, Duvall)", kind: "valley" },
  { id: "seattle", label: "Seattle", kind: "seattle" },
  { id: "unincorporated", label: "Unincorporated King County", kind: "county" },
  { id: "elsewhere-king", label: "Elsewhere in King County", kind: "elsewhere" },
  { id: "outside", label: "Outside King County", kind: "outside" },
] as const;

export const PROPERTY_STATUS = [
  { id: "vacant", label: "I own the lot (vacant)" },
  { id: "keep", label: "I own the home and plan to keep it" },
  { id: "tear", label: "I own the home and may tear it down" },
  { id: "buying", label: "I am buying and want to check first" },
  { id: "undecided", label: "Not decided" },
] as const;

export const FEATURES = [
  { id: "shoreline", label: "Waterfront or near a shoreline" },
  { id: "slope", label: "Steep slope or hillside" },
  { id: "trees", label: "Heavily wooded or large trees" },
  { id: "wetland", label: "Stream, wetland or low wet ground nearby" },
  { id: "septic", label: "No sewer (septic) or no city water (well)" },
  { id: "hoa", label: "Homeowners association or recorded covenants" },
  { id: "existing", label: "Existing home or structure to remove" },
  { id: "access", label: "Shared driveway, easement or tight access" },
  { id: "unknown", label: "I do not know yet" },
] as const;

export const BUDGET_BANDS = [
  { id: "under-250", label: "Under $250K" },
  { id: "250-500", label: "$250K to $500K" },
  { id: "500-1m", label: "$500K to $1M" },
  { id: "1m-2m", label: "$1M to $2M" },
  { id: "2m-up", label: "$2M and up" },
  { id: "unsure", label: "Not sure yet" },
] as const;

export const TIMELINES = [
  { id: "3mo", label: "Within 3 months" },
  { id: "3-6", label: "3 to 6 months" },
  { id: "6-12", label: "6 to 12 months" },
  { id: "year-plus", label: "More than a year" },
  { id: "exploring", label: "Just exploring" },
] as const;

export type ProjectId = (typeof PROJECT_TYPES)[number]["id"];
export type AreaId = (typeof AREAS)[number]["id"];
export type StatusId = (typeof PROPERTY_STATUS)[number]["id"];
export type FeatureId = (typeof FEATURES)[number]["id"];
export type BudgetId = (typeof BUDGET_BANDS)[number]["id"];
export type TimelineId = (typeof TIMELINES)[number]["id"];

export type CanWeBuildAnswers = {
  projectType: ProjectId | "";
  area: AreaId | "";
  address: string;
  status: StatusId | "";
  features: FeatureId[];
  lotSize: string;
  budget: BudgetId | "";
  timeline: TimelineId | "";
};

export const emptyAnswers: CanWeBuildAnswers = {
  projectType: "",
  area: "",
  address: "",
  status: "",
  features: [],
  lotSize: "",
  budget: "",
  timeline: "",
};

export function labelOf<T extends { id: string; label: string }>(list: readonly T[], id: string) {
  return list.find((item) => item.id === id)?.label ?? "";
}
