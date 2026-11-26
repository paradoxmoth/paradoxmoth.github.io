/** Small helpers for building engraving-style SVG paths. All output is in viewBox units. */

const f = (n: number) => n.toFixed(2);

type Pt = [number, number];

export function polyline(points: Pt[]): string {
  return points.map(([x, y], i) => `${i ? "L" : "M"}${f(x)} ${f(y)}`).join(" ");
}

/**
 * Archimedean spiral from radius r0 to r1 over `turns`, starting at `start` (radians,
 * screen coordinates: 0 = right, -π/2 = up). dir 1 = clockwise on screen, -1 = counter.
 */
export function spiral(cx: number, cy: number, r0: number, r1: number, turns: number, start: number, dir: 1 | -1): string {
  const steps = Math.ceil(turns * 72);
  const pts: Pt[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = start + dir * t * turns * 2 * Math.PI;
    const r = r0 + (r1 - r0) * t;
    pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  return polyline(pts);
}

/** Point on a logarithmic spiral r = a·e^(bθ), rotated by `rot`. */
export function logPoint(cx: number, cy: number, a: number, b: number, theta: number, rot: number, r = a * Math.exp(b * theta)): Pt {
  return [cx + r * Math.cos(theta + rot), cy + r * Math.sin(theta + rot)];
}

/** Radial tick marks around a circle. */
export function ticks(cx: number, cy: number, rIn: number, rOut: number, count: number, longEvery = 0, rLong = rIn): string {
  const parts: string[] = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * 2 * Math.PI;
    const r0 = longEvery && i % longEvery === 0 ? rLong : rIn;
    parts.push(`M${f(cx + r0 * Math.cos(a))} ${f(cy + r0 * Math.sin(a))} L${f(cx + rOut * Math.cos(a))} ${f(cy + rOut * Math.sin(a))}`);
  }
  return parts.join(" ");
}

export { f as fmt };
export type { Pt };
