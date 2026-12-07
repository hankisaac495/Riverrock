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

export function makeLines(count = 44): CurrentLine[] {
  const rnd = seeded(7919);
  // Spread past the top and bottom so the bends never leave empty bands.
  const top = -140;
  const gap = (FIELD_H - 2 * top) / count;
  return Array.from({ length: count }, (_, i) => {
    const accent = rnd() < 0.3;
    return {
      y0: top + gap * (i + 0.5) + (rnd() - 0.5) * gap * 0.5,
      phase: i * 0.31 + rnd() * 0.4,
      width: accent ? 1.1 + rnd() * 1.2 : 0.7 + rnd() * 1,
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
    70 * Math.sin(x * 0.0011 - t * 0.1 + l.y0 * 0.0018) + // wide bends
    34 * Math.sin(x * 0.0026 - t * 0.23 + l.y0 * 0.0031) + // meanders
    9 * Math.sin(x * 0.0058 - t * 0.41 + l.phase) // ripple, per line
  );
}

/** Deterministic pseudo-random numbers (same output on server and client). */
export function seeded(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
