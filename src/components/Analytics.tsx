import Script from "next/script";
import { analyticsProvider } from "@/lib/analytics";

/**
 * Loads the chosen analytics script once the page is interactive. Each
 * option is cookieless and collects no personal data:
 *
 *   NEXT_PUBLIC_ANALYTICS=plausible  + NEXT_PUBLIC_PLAUSIBLE_DOMAIN (e.g. riverrockcreative.com)
 *   NEXT_PUBLIC_ANALYTICS=vercel     (turn on Web Analytics in the Vercel project)
 *   NEXT_PUBLIC_ANALYTICS=fathom     + NEXT_PUBLIC_FATHOM_SITE_ID
 *
 * Each script follows client-side navigation itself. A small queue stub is
 * set first, so events sent before the script loads aren't lost.
 */
export function Analytics() {
  if (analyticsProvider === "plausible") {
    const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
    if (!domain) return null;
    return (
      <>
        <Script id="plausible-queue">
          {`window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)}`}
        </Script>
        <Script src="https://plausible.io/js/script.js" data-domain={domain} />
      </>
    );
  }

  if (analyticsProvider === "vercel") {
    return (
      <>
        <Script id="vercel-analytics-queue">
          {`window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)}`}
        </Script>
        <Script src="/_vercel/insights/script.js" />
      </>
    );
  }

  if (analyticsProvider === "fathom") {
    const site = process.env.NEXT_PUBLIC_FATHOM_SITE_ID;
    if (!site) return null;
    return <Script src="https://cdn.usefathom.com/script.js" data-site={site} />;
  }

  return null;
}
