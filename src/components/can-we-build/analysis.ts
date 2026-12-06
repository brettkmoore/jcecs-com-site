import {
  AREAS,
  BUDGET_BANDS,
  FEATURES,
  PROJECT_TYPES,
  PROPERTY_STATUS,
  TIMELINES,
  labelOf,
  type CanWeBuildAnswers,
  type FeatureId,
} from "../../data/can-we-build.ts";

const USUAL = [
  "Setbacks from each property line",
  "Lot coverage and impervious surface limits",
  "Building height and stories",
  "Critical areas, including steep slopes, wetlands and streams, and their buffers",
  "Utilities, such as sewer or septic, water and power, and access",
  "Permit path and review time",
];

const FEATURE_COPY: Record<Exclude<FeatureId, "unknown">, string> = {
  shoreline:
    "Shoreline rules often add extra setbacks, height limits and review. Docks and bulkheads usually need separate approvals.",
  slope:
    "Steep slopes are often mapped as geologic hazard areas. A geotechnical report and engineered foundation or drainage are common, and they can change the footprint and the budget.",
  trees: "Many cities limit removal of larger trees and may require replacement or a tree plan.",
  wetland:
    "Wetlands and streams usually carry protected buffers. A critical area study is often required before design is final.",
  septic:
    "Septic and wells need soil testing and health department approval, and the lot has to be able to hold the system. This can decide whether a design fits.",
  hoa: "Recorded covenants can limit height, materials, fences and where a home sits. Send us your covenants early.",
  existing:
    "Demolition needs its own permit, utility disconnects and site-safety steps. Older homes may need hazardous-material testing first.",
  access: "Easements can restrict where building can happen. Tight access affects equipment, delivery and cost.",
};

const UNKNOWN_FACTOR = {
  title: "I do not know yet",
  text: "That is normal. Most of these show up in the title report, a survey and the county's public maps. We will help you find out.",
};

const NOTES: Record<"new" | "remodel" | "outdoor" | "unsure", string[]> = {
  new: ["Site work and utilities", "Design and permit review", "Soil and slope"],
  remodel: ["Existing structure condition", "Permit scope", "Structural or utility upgrades"],
  outdoor: ["Footings and structure", "Utilities and gas", "Setbacks and permit scope"],
  unsure: [
    "The condition of the lot or the existing house",
    "How much of the work needs a permit",
    "Access for equipment and materials",
  ],
};

export type Analysis = {
  summary: string;
  authority: string;
  authorityNote: string;
  usual: string[];
  factors: { title: string; text: string }[];
  budgetNotes: string[];
  echo: string;
  confirms: string[];
  disclaimer: string;
};

function noteGroup(project: string) {
  if (project === "new-home" || project === "teardown") return "new" as const;
  if (project === "remodel" || project === "addition") return "remodel" as const;
  if (project === "unsure" || !project) return "unsure" as const;
  return "outdoor" as const;
}

export function authorityFor(areaId: string) {
  const area = AREAS.find((item) => item.id === areaId);
  if (!area) return "Your local city or county.";
  if (area.kind === "city") {
    return `The City of ${area.label} sets zoning, setbacks and permit rules for your property.`;
  }
  if (area.kind === "seattle") return "The City of Seattle.";
  if (area.kind === "county") return "King County sets zoning and permit rules for unincorporated properties.";
  if (area.kind === "valley") {
    return "The city (Snoqualmie, North Bend, Duvall, Carnation) or King County, depending on the exact address.";
  }
  if (area.kind === "outside") return "Your local city or county.";
  return "A city in King County, or King County itself, sets zoning and permit rules for your property.";
}

export function buildAnalysis(answers: CanWeBuildAnswers): Analysis {
  const project = labelOf(PROJECT_TYPES, answers.projectType) || "a project";
  const area = labelOf(AREAS, answers.area) || "the property you described";
  const status = labelOf(PROPERTY_STATUS, answers.status);
  const summary = status
    ? `You are planning ${project.toLowerCase()} in ${area}. ${status}.`
    : `You are planning ${project.toLowerCase()} in ${area}.`;

  const known = answers.features.filter((id) => id !== "unknown");
  const factors =
    known.length === 0 || answers.features.includes("unknown")
      ? [UNKNOWN_FACTOR]
      : known.map((id) => ({
          title: labelOf(FEATURES, id),
          text: FEATURE_COPY[id as Exclude<FeatureId, "unknown">],
        }));

  const budget = labelOf(BUDGET_BANDS, answers.budget);
  const timing = labelOf(TIMELINES, answers.timeline);
  const echo =
    budget && timing
      ? `You told us your budget is roughly ${budget} and you hope to start ${timing.toLowerCase()}. We will say plainly if that does not look realistic for your project.`
      : "";

  return {
    summary,
    authority: authorityFor(answers.area),
    authorityNote: "Rules differ by zone and by lot. We confirm the exact ones for your lot.",
    usual: USUAL,
    factors,
    budgetNotes: NOTES[noteGroup(answers.projectType)],
    echo,
    confirms: [
      "Exact zoning and setbacks for your parcel",
      "Buildable area after critical-area buffers",
      "Utilities and access",
      "Permit path",
      "A realistic budget range",
    ],
    disclaimer:
      "This is a general checklist built from the answers you gave. It is not a survey, a zoning determination or a permit review. Rules change and vary by lot. JC confirms the specifics with you before anything is promised.",
  };
}

export function formatAnalysis(analysis: Analysis) {
  const lines = [
    "Your buildability analysis",
    analysis.summary,
    "",
    "Who sets the rules for your property",
    analysis.authority,
    analysis.authorityNote,
    "",
    "What usually decides what can be built",
    ...analysis.usual.map((item) => `- ${item}`),
    "",
    "Factors to check for your property",
    ...analysis.factors.flatMap((item) => [item.title, item.text, ""]),
    "Things that commonly affect budget and timeline",
    ...analysis.budgetNotes.map((item) => `- ${item}`),
    analysis.echo,
    "",
    "What JC confirms for you",
    ...analysis.confirms.map((item) => `- ${item}`),
    "",
    analysis.disclaimer,
  ];
  return lines.filter((line) => line !== "").join("\n");
}
