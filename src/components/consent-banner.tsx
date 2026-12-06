import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { loadTags, stopTags } from "@/lib/analytics";
import { CONSENT_EVENT, readConsent, writeConsent, type ConsentChoice } from "@/lib/consent";

export function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const choice = readConsent();
    if (choice === "granted") loadTags();
    if (choice === null) setOpen(true);
    const onSettings = () => setOpen(true);
    window.addEventListener(CONSENT_EVENT, onSettings);
    return () => window.removeEventListener(CONSENT_EVENT, onSettings);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("has-consent", open);
    return () => document.body.classList.remove("has-consent");
  }, [open]);

  const choose = (choice: ConsentChoice) => {
    writeConsent(choice);
    if (choice === "granted") loadTags();
    else stopTags();
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="consent-banner" role="region" aria-label="Cookie notice">
      <p>
        We use optional cookies to measure visits and ads. The site works the same if you decline.{" "}
        <Link to="/privacy">Privacy notice</Link>
      </p>
      <div>
        <button type="button" onClick={() => choose("denied")}>
          Decline
        </button>
        <button type="button" onClick={() => choose("granted")}>
          Accept
        </button>
      </div>
    </div>
  );
}
