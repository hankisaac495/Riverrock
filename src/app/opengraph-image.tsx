import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getSettings } from "@/sanity/lib/data";

/**
 * Default share image: a brand card, used unless Site settings has a default
 * share image or a page sets its own. Rendered at build time.
 */
export const alt = "River Rock Creative: building brand ecosystems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (file: string) => readFile(join(process.cwd(), "src/app/_og", file));
const [semibold, medium] = await Promise.all([font("Barlow-SemiBold.ttf"), font("Barlow-Medium.ttf")]);

// The current, as a few long bends (same feel as the home hero).
const lines = Array.from({ length: 14 }, (_, i) => {
  const y = 250 + i * 34;
  const d = `M-20 ${y} C 300 ${y - 70}, 520 ${y + 60}, 800 ${y - 10} S 1120 ${y - 80}, 1240 ${y - 30}`;
  return { d, accent: i % 4 === 1, w: i % 5 === 2 ? 3 : 1.5 };
});

export default async function Image() {
  const settings = await getSettings();
  // One sentence per line, as on the home page.
  const headline = (settings?.tagline || "Shaped by the current. Positioned to endure.").split(/(?<=[.!?])\s+/);
  const descriptor = (settings?.descriptor || "Building brand ecosystems.").replace(/\.$/, "");

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#fdfcfc", position: "relative" }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", inset: 0 }}>
          {lines.map((l, i) => (
            <path key={i} d={l.d} fill="none" stroke={l.accent ? "#e15929" : "#2a462b"} strokeOpacity={l.accent ? 0.55 : 0.18} strokeWidth={l.w} />
          ))}
        </svg>
        <div style={{ display: "flex", flexDirection: "column", padding: "72px 80px", position: "relative" }}>
          <svg width="88" height="88" viewBox="0 0 300 300">
            <rect width="300" height="300" fill="#e15929" />
            <path fill="#fff" d="M139.69 184.85c0-9.19 3.41-17.98 9.63-24.75l27.62-30.11c3.11-3.39 3.93-8.33 2.07-12.54-1.85-4.21-6.03-6.96-10.63-6.96H116.7v74.37c0 8.04 1.56 15.85 4.67 23.21 3 7.1 7.29 13.48 12.77 18.95 5.47 5.47 11.84 9.74 18.95 12.74 7.36 3.11 15.16 4.66 23.21 4.66h61.28v-22.99h-61.28c-20.2 0-36.61-16.38-36.61-36.57z" />
            <path fill="#fff" d="M208.59 171.6l10.88-10.81c5.76-5.76 10.26-12.46 13.37-19.98 3.12-7.52 4.7-15.45 4.7-23.59 0-8.32-1.63-16.39-4.85-24.01-3.11-7.35-7.55-13.94-13.22-19.6-5.66-5.66-12.26-10.09-19.6-13.19-7.61-3.22-15.69-4.83-24.02-4.83h-69.71c-5.9 0-11.62 1.14-17.02 3.42-5.21 2.2-9.88 5.34-13.89 9.35-4.01 4.01-7.15 8.68-9.36 13.89-2.28 5.4-3.43 11.12-3.43 17.02v145.15h45.06c-1.59-1.14-3.12-2.64-4.59-4.11-5.47-5.47-9.73-11.83-12.73-18.93-3.11-7.36-4.64-15.15-4.64-23.2V99.27c0-11.42 9.19-20.79 20.61-20.79h69.71c21.33 0 38.68 17.39 38.68 38.72 0 10.33-4.02 20.06-11.33 27.37l-29.27 29.28c-3.51 3.51-4.55 8.73-2.65 13.32 1.9 4.59 6.34 7.54 11.3 7.54h55v-23.1h-34.04z" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 64, fontFamily: "Barlow", fontWeight: 600, fontSize: 76, lineHeight: 1.08, color: "#2a462b" }}>
            {headline.map((line, i) => (
              <span key={i}>{line}</span>
            ))}
          </div>
          <div style={{ marginTop: 36, fontFamily: "Barlow", fontWeight: 500, fontSize: 30, color: "#474747", letterSpacing: 1 }}>
            {`River Rock Creative · ${descriptor}`}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Barlow", data: semibold, weight: 600, style: "normal" },
        { name: "Barlow", data: medium, weight: 500, style: "normal" },
      ],
    },
  );
}
