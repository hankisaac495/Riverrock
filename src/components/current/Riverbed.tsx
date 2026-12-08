import { FIELD_H, FIELD_W, FIELD_X0, FIELD_X1, lineStyle, lineY, linesFor, type CurrentVariant } from "./flowField";

// Riverbed: the current at rest, computed at build time and rendered as plain
// SVG. It is what visitors see without JavaScript or with reduced motion, and
// the live canvas starts from exactly this drawing.
//
// It samples more coarsely than the canvas (every 48 units, whole numbers):
// the smoothed curve stays within 0.7 units of the true line (under a pixel),
// and the page's HTML is about four times lighter.
const RIVERBED_STEP = 48;

function smoothPath(points: [number, number][]): string {
  const f = (n: number) => Math.round(n).toString();
  let d = `M${f(points[0][0])} ${f(points[0][1])}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [x, y] = points[i];
    const [nx, ny] = points[i + 1];
    d += `Q${f(x)} ${f(y)} ${f((x + nx) / 2)} ${f((y + ny) / 2)}`;
  }
  const [lx, ly] = points[points.length - 1];
  return d + `L${f(lx)} ${f(ly)}`;
}

const BRAND = { orange: "var(--color-primary-brand-1)", green: "var(--color-primary-dark-1)" };

const pathsFor = (variant: CurrentVariant) =>
  linesFor(variant).map((line, i) => {
    const points: [number, number][] = [];
    for (let x = FIELD_X0; x <= FIELD_X1; x += RIVERBED_STEP) points.push([x, lineY(line, x, 0)]);
    return { line, d: smoothPath(points), delay: (i * 37) % 900, ...lineStyle(line, variant, BRAND) };
  });

const PATHS: Record<CurrentVariant, ReturnType<typeof pathsFor>> = { home: pathsFor("home"), services: pathsFor("services") };

export function Riverbed({ className = "", variant = "home" }: { className?: string; variant?: CurrentVariant }) {
  const paths = PATHS[variant];
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${FIELD_W} ${FIELD_H}`}
      preserveAspectRatio="xMidYMid slice"
      className={`riverbed ${className}`}
    >
      {paths.map(({ line, d, delay, color, alpha }, i) => (
        <path
          key={i}
          d={d}
          pathLength={1}
          fill="none"
          stroke={color}
          strokeWidth={line.width}
          strokeLinecap="round"
          opacity={alpha}
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
    </svg>
  );
}
