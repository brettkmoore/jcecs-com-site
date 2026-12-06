import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { AREAS, FEATURES, PROJECT_TYPES, emptyAnswers, type CanWeBuildAnswers } from "../../data/can-we-build.ts";
import { authorityFor, buildAnalysis, formatAnalysis } from "./analysis.ts";

function answers(partial: Partial<CanWeBuildAnswers>): CanWeBuildAnswers {
  return { ...emptyAnswers, projectType: "new-home", area: "bellevue", status: "vacant", budget: "1m-2m", timeline: "6-12", ...partial };
}

describe("buildAnalysis", () => {
  it("maps each area to the authority that sets the rules", () => {
    assert.match(authorityFor("bellevue"), /The City of Bellevue sets zoning/);
    assert.match(authorityFor("kirkland"), /The City of Kirkland/);
    assert.equal(authorityFor("seattle"), "The City of Seattle.");
    assert.match(authorityFor("unincorporated"), /King County sets zoning/);
    assert.match(authorityFor("snoqualmie-valley"), /North Bend, Duvall, Carnation/);
    assert.equal(authorityFor("outside"), "Your local city or county.");
    assert.match(authorityFor("elsewhere-king"), /King County/);
  });

  it("adds a card for each known feature and a fallback when none are known", () => {
    const none = buildAnalysis(answers({ features: [] }));
    assert.equal(none.factors.length, 1);
    assert.match(none.factors[0].text, /title report/);
    const unknown = buildAnalysis(answers({ features: ["unknown", "slope"] }));
    assert.equal(unknown.factors.length, 1);
    assert.match(unknown.factors[0].text, /title report/);
    for (const feature of FEATURES) {
      if (feature.id === "unknown") continue;
      const analysis = buildAnalysis(answers({ features: [feature.id] }));
      assert.equal(analysis.factors[0].title, feature.label);
      assert.ok(analysis.factors[0].text.length > 20);
    }
  });

  it("does not invent setback numbers, zone codes, or parcel facts", () => {
    for (const project of PROJECT_TYPES) {
      for (const area of AREAS) {
        const analysis = buildAnalysis(
          answers({
            projectType: project.id,
            area: area.id,
            features: FEATURES.map((item) => item.id).filter((id) => id !== "unknown"),
          }),
        );
        const text = [
          analysis.summary,
          analysis.authority,
          analysis.authorityNote,
          ...analysis.usual,
          ...analysis.factors.flatMap((item) => [item.title, item.text]),
          ...analysis.budgetNotes,
          ...analysis.confirms,
          analysis.disclaimer,
        ].join("\n");
        assert.doesNotMatch(text, /\b\d+(\.\d+)?\s*(ft|feet|foot|%|setbacks?)\b/i);
        assert.doesNotMatch(text, /\b(R|SF|NR|CBD)-\d/);
        assert.doesNotMatch(text, /parcel (number|id|pin)\s*[#:]?\s*\d/i);
        assert.match(formatAnalysis(analysis), /not a survey/);
      }
    }
  });
});
