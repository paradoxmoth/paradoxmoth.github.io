import { polyline, type Pt } from "./geometry";
import type { IllustrationProps } from "./registry";

// Trefoil knot as a flat ribbon. z tells which strand passes over at each crossing.
const N = 720;
const HALF = 9; // half the ribbon's width
const K = 29;
const at = (t: number): [number, number, number] => [
  120 + K * (Math.sin(t) + 2 * Math.sin(2 * t)),
  112 + K * (Math.cos(t) - 2 * Math.cos(2 * t)),
  -Math.sin(3 * t),
];

const CENTRE = Array.from({ length: N }, (_, i) => at((i / N) * 2 * Math.PI));
const normal = (i: number): Pt => {
  const [x0, y0] = CENTRE[(i + N - 1) % N];
  const [x1, y1] = CENTRE[(i + 1) % N];
  const len = Math.hypot(x1 - x0, y1 - y0);
  return [-(y1 - y0) / len, (x1 - x0) / len];
};

// A point is hidden where another part of the ribbon runs above it.
const hidden = (x: number, y: number, i: number) =>
  CENTRE.some(([cx, cy, z], j) => {
    const apart = Math.min(Math.abs(i - j), N - Math.abs(i - j));
    return apart > 40 && z > CENTRE[i][2] && Math.hypot(cx - x, cy - y) < HALF + 1.6;
  });

/** The line running at `offset` from the centre, broken where it passes under. */
function strand(offset: number): string[] {
  const pts = CENTRE.map(([x, y], i): Pt | null => {
    const [nx, ny] = normal(i);
    const p: Pt = [x + nx * offset, y + ny * offset];
    return hidden(p[0], p[1], i) ? null : p;
  });
  // Start at a gap so no run is split across the seam.
  const start = pts.findIndex((p) => p === null);
  const runs: Pt[][] = [[]];
  for (let k = 0; k < N; k++) {
    const p = pts[(start + k) % N];
    if (p) runs[runs.length - 1].push(p);
    else if (runs[runs.length - 1].length) runs.push([]);
  }
  return runs.filter((r) => r.length > 1).map(polyline);
}

const EDGES = [...strand(HALF), ...strand(-HALF)];
const INNER = [...strand(HALF - 3.5), ...strand(-HALF + 3.5)];

/** Geometry · trefoil knot, one unbroken band. On hover it turns by a third. */
export function Knot({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round">
      <g className="part knot-band">
        {EDGES.map((d) => (
          <path key={d} d={d} strokeWidth={1.1} />
        ))}
        {INNER.map((d) => (
          <path key={d} d={d} strokeWidth={0.45} />
        ))}
      </g>
    </svg>
  );
}
