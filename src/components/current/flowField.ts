/**
 * The shape of "The Current". One deterministic description, shared by the
 * server-rendered riverbed (SVG) and the live canvas, so the canvas starts
 * exactly where the static drawing is and the hand-off is seamless.
 *
 * The current is a bundle of long lines crossing the whole hero. Each line is
 * a sum of slow, wide sine bends that travel left to right at about the same
 * speed, so the bundle moves as one body of water. Neighbouring lines share
 * almost the same bends, so they stay roughly parallel and rarely cross.
 */

/** Field coordinates: the drawing is laid out on a 1600x900 board ("slice" fit). */
export const FIELD_W = 1600;
export const FIELD_H = 900;
/** Lines start and end a little outside the board. */
export const FIELD_X0 = -80;
export const FIELD_X1 = FIELD_W + 80;
/** Sampling step along a line, in field units. */
export const LINE_STEP = 16;

export type CurrentLine = {
  y0: number;
  phase: number;
  width: number;
  alpha: number;
  /** Orange accent line (the rest are green). */
  accent: boolean;
  /** Carries a travelling glint of light. */
  glint: boolean;
};

/**
 * Variants of the current. "home" is the home hero: green and orange lines on
 * white. "services" is a different bundle (other seed, fewer lines) drawn in
 * white on the light green band.
 */
export type CurrentVariant = "home" | "services";

const VARIANTS: Record<CurrentVariant, { seed: number; count: number; tone: "brand" | "white" }> = {
  home: { seed: 7919, count: 44, tone: "brand" },
  services: { seed: 104729, count: 34, tone: "white" },
};

export const linesFor = (variant: CurrentVariant) => makeLines(VARIANTS[variant].count, VARIANTS[variant].seed);

/** Colour and opacity of a line in a variant. White lines need more opacity to read on light green. */
export function lineStyle(line: CurrentLine, variant: CurrentVariant, brand: { orange: string; green: string }) {
  if (VARIANTS[variant].tone === "white") {
    return { color: "#ffffff", alpha: line.accent ? 1 : Math.min(1, 0.5 + (line.alpha - 0.14) * 2.4) };
  }
  return { color: line.accent ? brand.orange : brand.green, alpha: line.alpha };
}

export const glintColor = (variant: CurrentVariant) => (VARIANTS[variant].tone === "white" ? "255,255,255" : "225,89,41");

export function makeLines(count = 44, seed = 7919): CurrentLine[] {
  const rnd = seeded(seed);
  // Spread past the top and bottom so the bends never leave empty bands.
  const top = -180;
  const gap = (FIELD_H - 2 * top) / count;
  return Array.from({ length: count }, (_, i) => {
    const accent = rnd() < 0.3;
    return {
      y0: top + gap * (i + 0.5) + (rnd() - 0.5) * gap * 0.5,
      phase: i * 0.31 + rnd() * 0.4,
      // Squared spread: most lines stay fine, a few run noticeably heavier.
      width: accent ? 1 + rnd() ** 2 * 2.4 : 0.6 + rnd() ** 2 * 1.9,
      alpha: accent ? 0.35 + rnd() * 0.35 : 0.14 + rnd() * 0.18,
      accent,
      glint: accent && rnd() < 0.5,
    };
  });
}

/** Height of a line at x, at time t (seconds). */
export function lineY(l: CurrentLine, x: number, t: number): number {
  return (
    l.y0 -
    (x - FIELD_W / 2) * 0.05 + // the river runs very slightly uphill
    80 * Math.sin(x * 0.0012 - t * 0.13 + l.y0 * 0.0018) + // wide bends
    44 * Math.sin(x * 0.003 - t * 0.3 + l.y0 * 0.0031) + // meanders
    12 * Math.sin(x * 0.0065 - t * 0.53 + l.phase) // ripple, per line
  );
}

/** Deterministic pseudo-random numbers (same output on server and client). */
export function seeded(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
