import { arcPoints, fmt, polar, polyline, type Pt } from "./geometry";
import type { IllustrationProps } from "./registry";

const C = 120;

// Rings from the outside in. Each has one doorway (gap) at `door` degrees.
// Each band between two rings has one radial wall that forces the long way round.
const RINGS = [
  { r: 90, door: 90 },
  { r: 76, door: 270 },
  { r: 62, door: 30 },
  { r: 48, door: 210 },
  { r: 34, door: 120 },
  { r: 20, door: 300 },
];
const WALLS = [100, 260, 40, 220, 130]; // one per band, outermost band first

const GAP_PX = 11; // doorway width, constant in pixels

const RING_PATHS = RINGS.map(({ r, door }) => {
  const half = ((GAP_PX / r) * 180) / Math.PI / 2;
  return polyline(arcPoints(C, C, r, door + half, door + 360 - half));
}).join(" ");

const WALL_PATHS = WALLS.map((a, i) => {
  const [x0, y0] = polar(C, C, RINGS[i + 1].r, a);
  const [x1, y1] = polar(C, C, RINGS[i].r, a);
  return `M${fmt(x0)} ${fmt(y0)} L${fmt(x1)} ${fmt(y1)}`;
}).join(" ");

// Ariadne's thread: the actual way in, down the middle of each band.
const THREAD = (() => {
  const mid = (i: number) => (RINGS[i].r + RINGS[i + 1].r) / 2;
  // [band radius, from angle, to angle] — directions chosen to avoid each band's wall.
  const legs: [number, number, number][] = [
    [mid(0), 90, -90],
    [mid(1), 270, 390],
    [mid(2), 30, -150],
    [mid(3), 210, 120],
    [mid(4), 120, -60],
  ];
  const pts: Pt[] = [polar(C, C, 104, 90)];
  for (const [r, a0, a1] of legs) pts.push(...arcPoints(C, C, r, a0, a1));
  pts.push(polar(C, C, 8, -60));
  return polyline(pts);
})();

/** Philosophy · circular labyrinth. On hover Ariadne's thread traces the way to the centre. */
export function Labyrinth({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round">
      <path d={RING_PATHS} strokeWidth={1.3} />
      <path d={WALL_PATHS} strokeWidth={1.3} />

      {/* centre rosette */}
      <circle cx={C} cy={C} r={6} />
      {Array.from({ length: 6 }, (_, i) => {
        const [x, y] = polar(C, C, 6, i * 60);
        return <circle key={i} cx={x} cy={y} r={6} strokeWidth={0.4} />;
      })}

      {/* compass ticks around the outside */}
      {Array.from({ length: 24 }, (_, i) => {
        const [x0, y0] = polar(C, C, 98, i * 15);
        const [x1, y1] = polar(C, C, i % 6 === 0 ? 106 : 102, i * 15);
        return <path key={i} d={`M${fmt(x0)} ${fmt(y0)} L${fmt(x1)} ${fmt(y1)}`} strokeWidth={0.5} />;
      })}

      <path className="trace" d={THREAD} pathLength={1} strokeWidth={0.9} data-nodraw />
    </svg>
  );
}
