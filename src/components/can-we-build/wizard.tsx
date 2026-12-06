import { useEffect, useId, useRef, useState } from "react";
import {
  AREAS,
  BUDGET_BANDS,
  FEATURES,
  FOLLOW_UP_PROMISE,
  PROJECT_TYPES,
  PROPERTY_STATUS,
  TIMELINES,
  emptyAnswers,
  type CanWeBuildAnswers,
  type FeatureId,
} from "@/data/can-we-build";
import { captureAttribution } from "@/lib/attribution";
import { loadTags, track, trackMeta } from "@/lib/analytics";
import { readConsent } from "@/lib/consent";
import { buildAnalysis } from "./analysis.ts";
import { AnalysisResult } from "./result";
import { ReportForm } from "./report-form";

const STORAGE_KEY = "jc-can-we-build-answers";

const STEPS = [
  "What are you planning?",
  "Where is the property?",
  "Tell us about the property",
  "Budget and timing",
] as const;

function loadAnswers(): CanWeBuildAnswers {
  if (typeof window === "undefined") return emptyAnswers;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyAnswers;
    return { ...emptyAnswers, ...(JSON.parse(raw) as CanWeBuildAnswers) };
  } catch {
    return emptyAnswers;
  }
}

function valid(step: number, answers: CanWeBuildAnswers) {
  if (step === 1) return Boolean(answers.projectType);
  if (step === 2) return Boolean(answers.area);
  if (step === 3) return Boolean(answers.status);
  return Boolean(answers.budget && answers.timeline);
}

export function Wizard() {
  const [answers, setAnswers] = useState<CanWeBuildAnswers>(emptyAnswers);
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [sentTo, setSentTo] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);
  const viewed = useRef(false);
  const skipWrite = useRef(true);
  const seenStep = useRef(false);
  const errorId = useId();

  useEffect(() => {
    captureAttribution();
    setAnswers(loadAnswers());
    const sendView = () => {
      if (viewed.current || readConsent() !== "granted") return;
      loadTags();
      track("can_we_build_view");
      trackMeta("CanWeBuildView");
      viewed.current = true;
    };
    sendView();
    const onConsent = () => queueMicrotask(sendView);
    window.addEventListener("jc-consent-change", onConsent);
    return () => window.removeEventListener("jc-consent-change", onConsent);
  }, []);

  useEffect(() => {
    if (skipWrite.current) {
      skipWrite.current = false;
      return;
    }
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
  }, [answers]);

  useEffect(() => {
    if (!seenStep.current) {
      seenStep.current = true;
      return;
    }
    const target = step > 4 ? document.getElementById("analysis-heading") : headingRef.current;
    target?.focus();
  }, [step]);

  const patch = (next: Partial<CanWeBuildAnswers>) => {
    if (!started.current) {
      started.current = true;
      track("can_we_build_start");
      trackMeta("CanWeBuildStart");
    }
    setAnswers((current) => ({ ...current, ...next }));
    setError("");
  };

  const toggleFeature = (id: FeatureId) => {
    const current = answers.features;
    let features: FeatureId[];
    if (id === "unknown") {
      features = current.includes("unknown") ? [] : ["unknown"];
    } else if (current.includes(id)) {
      features = current.filter((item) => item !== id);
    } else {
      features = [...current.filter((item) => item !== "unknown"), id];
    }
    patch({ features });
  };

  const go = (next: number) => {
    if (next > step && !valid(step, answers)) {
      setError("Choose an answer to continue.");
      return;
    }
    setError("");
    if (next === 5) {
      track("can_we_build_analysis", {
        project_type: answers.projectType,
        area: answers.area,
        budget_band: answers.budget,
        timeline: answers.timeline,
      });
      trackMeta("CanWeBuildAnalysis", {
        project_type: answers.projectType,
        area: answers.area,
        budget_band: answers.budget,
        timeline: answers.timeline,
      });
    }
    setStep(next);
  };

  const reset = () => {
    sessionStorage.removeItem(STORAGE_KEY);
    setAnswers(emptyAnswers);
    setSentTo("");
    setError("");
    setStep(1);
  };

  const analysis = buildAnalysis(answers);
  const live = step > 4 ? "Your buildability analysis" : `Step ${step} of 4. ${STEPS[step - 1]}`;

  return (
    <div className="wizard" id="analysis">
      <p className="live" aria-live="polite">
        {live}
      </p>
      {step <= 4 ? (
        <form
          onKeyDown={(event) => {
            if (event.key !== "Enter") return;
            const tag = (event.target as HTMLElement).tagName;
            if (tag === "TEXTAREA" || tag === "BUTTON") return;
            event.preventDefault();
            go(step + 1);
          }}
          onSubmit={(event) => {
            event.preventDefault();
            go(step + 1);
          }}
        >
          <p className="step-count">Step {step} of 4</p>
          <div
            className="progress"
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={4}
            aria-valuenow={step}
            aria-label="Analysis progress"
          >
            <span style={{ width: `${(step / 4) * 100}%` }} />
          </div>
          <h2 id="step-heading" ref={headingRef} tabIndex={-1}>
            {STEPS[step - 1]}
          </h2>
          {step === 1 ? (
            <fieldset aria-describedby={error ? errorId : undefined}>
              <legend className="sr">Project type</legend>
              <div className="choice-grid">
                {PROJECT_TYPES.map((item) => (
                  <label key={item.id} className={answers.projectType === item.id ? "choice on" : "choice"}>
                    <input
                      type="radio"
                      name="project"
                      value={item.id}
                      checked={answers.projectType === item.id}
                      onChange={() => patch({ projectType: item.id })}
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ) : null}
          {step === 2 ? (
            <fieldset aria-describedby={error ? errorId : undefined}>
              <legend>Area</legend>
              <select
                value={answers.area}
                onChange={(event) => patch({ area: event.target.value as CanWeBuildAnswers["area"] })}
              >
                <option value="">Select an area</option>
                {AREAS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
              {answers.area === "outside" ? (
                <p className="helper">
                  We mainly build on the Eastside and in Seattle. We will tell you honestly if your property is outside our range.
                </p>
              ) : null}
              <label>
                Street address or parcel number (optional)
                <input
                  value={answers.address}
                  onChange={(event) => patch({ address: event.target.value })}
                  autoComplete="street-address"
                />
              </label>
              <p className="helper">Helps us prepare. We do not look up your parcel automatically on this page.</p>
            </fieldset>
          ) : null}
          {step === 3 ? (
            <>
              <fieldset aria-describedby={error ? errorId : undefined}>
                <legend>Where do you stand with the property?</legend>
                <div className="choice-grid">
                  {PROPERTY_STATUS.map((item) => (
                    <label key={item.id} className={answers.status === item.id ? "choice on" : "choice"}>
                      <input
                        type="radio"
                        name="status"
                        value={item.id}
                        checked={answers.status === item.id}
                        onChange={() => patch({ status: item.id })}
                      />
                      <span>{item.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend>Does any of this apply? Check all that you know of.</legend>
                <div className="choice-grid">
                  {FEATURES.map((item) => (
                    <label key={item.id} className={answers.features.includes(item.id) ? "choice on" : "choice"}>
                      <input
                        type="checkbox"
                        checked={answers.features.includes(item.id)}
                        onChange={() => toggleFeature(item.id)}
                      />
                      <span>{item.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <label>
                Approximate lot size
                <input
                  value={answers.lotSize}
                  placeholder="0.3 acre or 12,000 sq ft"
                  onChange={(event) => patch({ lotSize: event.target.value })}
                />
              </label>
            </>
          ) : null}
          {step === 4 ? (
            <>
              <fieldset aria-describedby={error ? errorId : undefined}>
                <legend>Rough budget for the project</legend>
                <div className="choice-grid">
                  {BUDGET_BANDS.map((item) => (
                    <label key={item.id} className={answers.budget === item.id ? "choice on" : "choice"}>
                      <input
                        type="radio"
                        name="budget"
                        value={item.id}
                        checked={answers.budget === item.id}
                        onChange={() => patch({ budget: item.id })}
                      />
                      <span>{item.label}</span>
                    </label>
                  ))}
                </div>
                <p className="helper">Ranges only. This helps us suggest a realistic path. It is not a quote.</p>
              </fieldset>
              <fieldset>
                <legend>When would you like to start?</legend>
                <div className="choice-grid">
                  {TIMELINES.map((item) => (
                    <label key={item.id} className={answers.timeline === item.id ? "choice on" : "choice"}>
                      <input
                        type="radio"
                        name="timeline"
                        value={item.id}
                        checked={answers.timeline === item.id}
                        onChange={() => patch({ timeline: item.id })}
                      />
                      <span>{item.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </>
          ) : null}
          {error ? (
            <p id={errorId} className="form-note">
              {error}
            </p>
          ) : null}
          <div className="wizard-nav">
            {step > 1 ? (
              <button className="btn btn-line" type="button" onClick={() => go(step - 1)}>
                Back
              </button>
            ) : null}
            <button className="btn" type="submit">
              {step === 4 ? "Show my analysis" : "Next"}
            </button>
          </div>
        </form>
      ) : (
        <div>
          {sentTo ? (
            <p className="thanks" role="status">
              Thank you. Your analysis is on its way to {sentTo}. {FOLLOW_UP_PROMISE}
            </p>
          ) : null}
          <AnalysisResult analysis={analysis} />
          <div className="report-block">
            <h2>Want this emailed to you?</h2>
            <p>
              You can also call <a href="tel:+14256437986">(425) 643-7986</a>.
            </p>
            {sentTo ? null : (
              <ReportForm
                answers={answers}
                analysis={analysis}
                onSent={(email) => {
                  sessionStorage.removeItem(STORAGE_KEY);
                  setSentTo(email);
                }}
              />
            )}
          </div>
          <div className="wizard-nav">
            <button className="btn btn-line" type="button" onClick={() => setStep(1)}>
              Change my answers
            </button>
            <button className="btn btn-line" type="button" onClick={reset}>
              Start over
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
