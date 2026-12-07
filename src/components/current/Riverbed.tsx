import { flowAngle, seeded } from "./flowField";

// Riverbed: streamlines of the flow field, computed once at build time and
// rendered as plain SVG. Works with no JavaScript and with reduced motion.

const W = 1600;
const H = 900;
const LINES = 64;
const STEPS = 150;
const STEP = 7;

type Line = { d: string; width: number; opacity: number; green: boolean; delay: number };

function buildLines(): Line[] {
  const rnd = seeded(7919);
  const lines: Line[] = [];
  for (let i = 0; i < LINES; i++) {
    let x = -100 + rnd() * (W * 0.9);
    let y = rnd() * H;
    let d = `M${x.toFixed(1)} ${y.toFixed(1)}`;
    for (let k = 0; k < STEPS; k++) {
      const a = flowAngle(x, y);
      x += Math.cos(a) * STEP;
      y += Math.sin(a) * STEP;
      d += `L${x.toFixed(1)} ${y.toFixed(1)}`;
      if (x > W + 50 || y < -50 || y > H + 50) break;
    }
    lines.push({
      d,
      width: 0.6 + rnd() * 2.2,
      opacity: 0.12 + rnd() * 0.4,
      green: rnd() < 0.3,
      delay: Math.round(rnd() * 900),
    });
  }
  return lines;
}

const lines = buildLines();

export function Riverbed({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className={`riverbed ${className}`}
    >
      {lines.map((l, i) => (
        <path
          key={i}
          d={l.d}
          pathLength={1}
          fill="none"
          stroke={l.green ? "var(--color-primary-dark-1)" : "var(--color-primary-brand-1)"}
          strokeWidth={l.width}
          strokeLinecap="round"
          opacity={l.green ? l.opacity * 0.5 : l.opacity}
          style={{ animationDelay: `${l.delay}ms` }}
        />
      ))}
    </svg>
  );
}
