export const CONSENT_KEY = "jc-consent-v1";
export const CONSENT_EVENT = "jc-consent-settings";

export type ConsentChoice = "granted" | "denied";

type Stored = { choice: ConsentChoice; at: number };

declare global {
  interface Navigator {
    globalPrivacyControl?: boolean;
  }
}

function gpcDenied() {
  return typeof navigator !== "undefined" && navigator.globalPrivacyControl === true;
}

export function readConsent(): ConsentChoice | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Stored;
      if (parsed.choice === "granted" || parsed.choice === "denied") return parsed.choice;
    }
  } catch {
    /* ignore broken storage */
  }
  return gpcDenied() ? "denied" : null;
}

export function writeConsent(choice: ConsentChoice) {
  localStorage.setItem(CONSENT_KEY, JSON.stringify({ choice, at: Date.now() } satisfies Stored));
  window.dispatchEvent(new Event("jc-consent-change"));
}

export function openConsentSettings() {
  window.dispatchEvent(new Event(CONSENT_EVENT));
}
