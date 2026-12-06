import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { attributionDetails } from "@/lib/attribution";
import { trackLead } from "@/lib/analytics";
import { sendInquiry } from "@/lib/inquiry";
import { type CanWeBuildAnswers, AREAS, BUDGET_BANDS, FEATURES, PROJECT_TYPES, PROPERTY_STATUS, TIMELINES, labelOf } from "@/data/can-we-build";
import { formatAnalysis, type Analysis } from "./analysis.ts";

function answerDetails(answers: CanWeBuildAnswers) {
  const features = answers.features.map((id) => labelOf(FEATURES, id)).filter(Boolean).join(", ");
  const rows = [
    { label: "Project type", value: labelOf(PROJECT_TYPES, answers.projectType) },
    { label: "Area", value: labelOf(AREAS, answers.area) },
    { label: "Address or parcel", value: answers.address.trim() },
    { label: "Property status", value: labelOf(PROPERTY_STATUS, answers.status) },
    { label: "Features", value: features },
    { label: "Lot size", value: answers.lotSize.trim() },
    { label: "Budget", value: labelOf(BUDGET_BANDS, answers.budget) },
    { label: "Timeline", value: labelOf(TIMELINES, answers.timeline) },
    ...attributionDetails(),
  ];
  return rows.filter((row) => row.value);
}

export function ReportForm({
  answers,
  analysis,
  onSent,
}: {
  answers: CanWeBuildAnswers;
  analysis: Analysis;
  onSent: (email: string) => void;
}) {
  const [renderedAt, setRenderedAt] = useState(0);
  const [state, setState] = useState<"idle" | "sending" | "unconfigured" | "failed">("idle");

  useEffect(() => {
    setRenderedAt(Date.now());
  }, []);

  if (state === "unconfigured") {
    return (
      <p className="thanks">
        Online messages are not connected to the office yet. Call{" "}
        <a href="tel:+14256437986">(425) 643-7986</a> and Carl or Cindy will take it from there.
      </p>
    );
  }

  return (
    <form
      className="contact"
      onSubmit={async (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const website = String(form.get("website") ?? "");
        const name = String(form.get("your-name") ?? "");
        const email = String(form.get("your-email") ?? "");
        const phone = String(form.get("your-phone") ?? "");
        const project = labelOf(PROJECT_TYPES, answers.projectType) || "Project";
        const area = labelOf(AREAS, answers.area) || "area not given";
        const started = renderedAt || Date.now();
        setState("sending");
        try {
          const result = await sendInquiry({
            data: {
              name,
              email,
              phone,
              subject: `Can We Build: ${project} in ${area}`,
              message: "Please email this buildability analysis and follow up about the project.",
              source: "can-we-build",
              details: answerDetails(answers),
              website,
              renderedAt: started,
              visitorText: formatAnalysis(analysis),
            },
          });
          if (!result.ok) {
            setState(result.reason);
            return;
          }
          const trapped = website.trim().length > 0 || Date.now() - started < 2000;
          if (!trapped) trackLead();
          onSent(email.trim());
        } catch {
          setState("failed");
        }
      }}
    >
      <h3>Email me my analysis</h3>
      <p className="helper">Optional. We use your details to send the report and so Carl or Cindy can follow up about your project.</p>
      <label>
        Your name
        <input name="your-name" required autoComplete="name" />
      </label>
      <label>
        Your email
        <input name="your-email" type="email" required autoComplete="email" />
      </label>
      <label>
        Phone (optional)
        <input name="your-phone" type="tel" autoComplete="tel" />
      </label>
      <label className="hp" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      {state === "failed" ? (
        <p className="form-note">
          That note did not go through. Call <a href="tel:+14256437986">(425) 643-7986</a>.
        </p>
      ) : null}
      <button className="send" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending" : "Email me my analysis"}
      </button>
      <p className="helper">
        We use your information to send this report and to respond about your project. We do not sell it. Details in our{" "}
        <Link to="/privacy">Privacy notice</Link>.
      </p>
    </form>
  );
}
