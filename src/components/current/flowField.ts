/**
 * The flow field behind "The Current". One deterministic function, shared by
 * the server-rendered riverbed (SVG) and the live particle canvas, so the
 * moving current always follows the drawn lines.
 *
 * Returns a direction (radians) at a point. Mostly left-to-right, with slow,
 * layered meanders, like water moving around stones.
 */
export function flowAngle(x: number, y: number, t = 0): number {
  const a = Math.sin(x * 0.0019 + t * 0.06) * 0.9;
  const b = Math.cos(y * 0.0026 - t * 0.045) * 0.7;
  const c = Math.sin((x + y) * 0.0011 + t * 0.03) * 0.6;
  return -0.12 + (a + b + c) * 0.55;
}

/** Deterministic pseudo-random numbers (same output on server and client). */
export function seeded(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
