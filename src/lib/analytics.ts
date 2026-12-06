import { readConsent } from "./consent.ts";

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  loaded?: boolean;
  version?: string;
  push?: Fbq;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

function envId(name: "VITE_GA4_ID" | "VITE_GOOGLE_ADS_ID" | "VITE_GOOGLE_ADS_LEAD_LABEL" | "VITE_META_PIXEL_ID") {
  const value = import.meta.env[name] as string | undefined;
  const trimmed = value?.trim() ?? "";
  return trimmed || undefined;
}

const GA4 = envId("VITE_GA4_ID");
const ADS = envId("VITE_GOOGLE_ADS_ID");
const LEAD = envId("VITE_GOOGLE_ADS_LEAD_LABEL");
const META = envId("VITE_META_PIXEL_ID");

let started = false;

function allowed() {
  return typeof window !== "undefined" && readConsent() === "granted";
}

function inject(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

export function loadTags() {
  if (!allowed() || started) return;
  if (!GA4 && !ADS && !META) return;
  started = true;

  if (GA4 || ADS) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    inject(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4 || ADS || "")}`);
    window.gtag("js", new Date());
    if (GA4) window.gtag("config", GA4);
    if (ADS) window.gtag("config", ADS);
  }

  if (META && !window.fbq) {
    const fbq: Fbq = function fbqStub(...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    } as Fbq;
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.push = fbq;
    window.fbq = fbq;
    if (!window._fbq) window._fbq = fbq;
    inject("https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", META);
    window.fbq("track", "PageView");
  }
}

export function stopTags() {
  if (typeof window === "undefined") return;
  if (GA4) (window as unknown as Record<string, boolean>)[`ga-disable-${GA4}`] = true;
  if (ADS) (window as unknown as Record<string, boolean>)[`ga-disable-${ADS}`] = true;
}

export function track(name: string, params?: Record<string, string>) {
  if (!allowed() || !started || !window.gtag) return;
  window.gtag("event", name, params);
}

export function trackMeta(name: string, params?: Record<string, string>, standard = false) {
  if (!allowed() || !started || !window.fbq || !META) return;
  window.fbq(standard ? "track" : "trackCustom", name, params);
}

export function trackPageView(path: string) {
  if (!allowed() || !started) return;
  if (window.gtag && GA4) window.gtag("event", "page_view", { page_path: path });
  if (window.fbq && META) window.fbq("track", "PageView");
}

export function trackLead() {
  if (!allowed() || !started) return;
  if (window.gtag) {
    window.gtag("event", "generate_lead", { lead_source: "can_we_build" });
    if (ADS && LEAD) window.gtag("event", "conversion", { send_to: `${ADS}/${LEAD}` });
  }
  if (window.fbq && META) window.fbq("track", "Lead");
}
