import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import { loadTags, trackPageView } from "@/lib/analytics";
import { readConsent } from "@/lib/consent";

export function AnalyticsListener() {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const first = useRef(true);

  useEffect(() => {
    const sync = () => {
      if (readConsent() === "granted") loadTags();
    };
    sync();
    window.addEventListener("jc-consent-change", sync);
    return () => window.removeEventListener("jc-consent-change", sync);
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    trackPageView(path);
  }, [path]);

  return null;
}
