/**
 * Privacy-friendly analytics: cookieless, no personal data, so no cookie banner.
 * The provider is chosen with NEXT_PUBLIC_ANALYTICS (see components/Analytics.tsx).
 * TODO(client): choose the tool. Unset = no analytics.
 */
export type AnalyticsProvider = "plausible" | "vercel" | "fathom";

export const analyticsProvider = (["plausible", "vercel", "fathom"] as const).find(
  (p) => p === process.env.NEXT_PUBLIC_ANALYTICS,
);

type Props = Record<string, string | number | boolean>;

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Props }) => void;
    va?: (kind: "event", data: { name: string; data?: Props }) => void;
    fathom?: { trackEvent: (name: string) => void };
  }
}

/**
 * Records a custom event, e.g. track("Contact request", { engagement: "partner" }).
 * Never pass names, emails or message text. Safe to call when analytics is off.
 */
export function track(name: string, props?: Props) {
  if (typeof window === "undefined") return;
  try {
    if (analyticsProvider === "plausible") window.plausible?.(name, props ? { props } : undefined);
    else if (analyticsProvider === "vercel") window.va?.("event", { name, data: props });
    else if (analyticsProvider === "fathom") window.fathom?.trackEvent(name);
  } catch {
    // Analytics must never break the page.
  }
}
