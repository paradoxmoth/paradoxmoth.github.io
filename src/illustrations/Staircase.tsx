import { polyline, type Pt } from "./geometry";
import type { IllustrationProps } from "./registry";

// A helical stair in elevation: angle θ turns around the newel, seen slightly from above.
const CX = 120;
const RX = 62;
const RY = 13;
const BOTTOM = 212;
const TOP = 48;
const TURNS = 1.75;
const STEPS = 30;
const START = 0.35; // radians; the first tread points toward the viewer

const at = (t: number, r = 1, lift = 0): Pt => {
  const a = START + t * TURNS * 2 * Math.PI;
  return [CX + Math.cos(a) * RX * r, BOTTOM - (BOTTOM - TOP) * t + Math.sin(a) * RY * r - lift];
};
const line = (...pts: Pt[]) => polyline(pts);
const helix = (r: number, lift: number) => polyline(Array.from({ length: 241 }, (_, i) => at(i / 240, r, lift)));

const RISE = (BOTTOM - TOP) / STEPS;
const NEWEL = 0.1;

// Each tread is a wedge from the newel to the outer edge, with its riser below.
const TREADS = Array.from({ length: STEPS }, (_, i) => {
  const y = i / STEPS;
  const next = (i + 1) / STEPS;
  const drop = RISE; // keep the whole tread level: cancel the climb across it
  const [ox, oy] = at(next, 1);
  const [ix, iy] = at(next, NEWEL);
  return `${line(at(y, NEWEL), at(y, 1), [ox, oy + drop], [ix, iy + drop])} ${line(at(y, 1), [at(y, 1)[0], at(y, 1)[1] + RISE * 0.7])}`;
});

const RAIL_LIFT = 24;
const BALUSTERS = Array.from({ length: STEPS + 1 }, (_, i) => line(at(i / STEPS, 1), at(i / STEPS, 1, RAIL_LIFT))).join(" ");

/** Architecture · spiral staircase around its newel post. On hover the way up is traced along the rail. */
export function Staircase({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round">
      {/* newel post with its finial */}
      <path d={`M116 ${BOTTOM + 4} V24 M124 ${BOTTOM + 4} V24`} />
      <path d="M113 24 H127 M114 20 H126" strokeWidth={0.8} />
      <circle cx={CX} cy={14} r={5} />

      {TREADS.map((d) => (
        <path key={d} d={d} strokeWidth={0.7} />
      ))}
      <path d={BALUSTERS} strokeWidth={0.4} />
      <path d={helix(1, RAIL_LIFT)} strokeWidth={1.1} />
      <path className="trace" d={helix(1, RAIL_LIFT)} pathLength={1} strokeWidth={2.4} data-nodraw />

      {/* floor */}
      <ellipse cx={CX} cy={BOTTOM + 5} rx={84} ry={11} strokeWidth={0.8} />
      <ellipse cx={CX} cy={BOTTOM + 5} rx={76} ry={8.5} strokeWidth={0.4} />
    </svg>
  );
}
