const KEY = "jc-attribution-v1";

const FIELDS = [
  ["utm_source", "Campaign source"],
  ["utm_medium", "Campaign medium"],
  ["utm_campaign", "Campaign name"],
  ["utm_content", "Campaign content"],
  ["utm_term", "Campaign term"],
  ["gclid", "Campaign gclid"],
  ["fbclid", "Campaign fbclid"],
  ["m", "Mailer code"],
] as const;

export type Attribution = Partial<Record<(typeof FIELDS)[number][0], string>>;

export function captureAttribution() {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const next: Attribution = {};
  for (const [key] of FIELDS) {
    const value = params.get(key)?.trim();
    if (value) next[key] = value.slice(0, 200);
  }
  if (!Object.keys(next).length) return;
  const stored = readAttribution();
  sessionStorage.setItem(KEY, JSON.stringify({ ...stored, ...next }));
}

export function readAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Attribution;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function attributionDetails() {
  const stored = readAttribution();
  return FIELDS.flatMap(([key, label]) => {
    const value = stored[key];
    return value ? [{ label, value }] : [];
  });
}
