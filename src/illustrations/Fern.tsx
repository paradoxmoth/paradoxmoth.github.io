import { fmt, polyline, spiral, type Pt } from "./geometry";
import type { IllustrationProps } from "./registry";

// Rachis (main stem) as a cubic Bézier from the base up to the tip.
const P: Pt[] = [
  [120, 228],
  [108, 160],
  [112, 90],
  [138, 34],
];
const bez = (t: number): Pt => {
  const u = 1 - t;
  return [
    u ** 3 * P[0][0] + 3 * u * u * t * P[1][0] + 3 * u * t * t * P[2][0] + t ** 3 * P[3][0],
    u ** 3 * P[0][1] + 3 * u * u * t * P[1][1] + 3 * u * t * t * P[2][1] + t ** 3 * P[3][1],
  ];
};
const tangent = (t: number): Pt => {
  const [x0, y0] = bez(Math.max(0, t - 0.01));
  const [x1, y1] = bez(Math.min(1, t + 0.01));
  const len = Math.hypot(x1 - x0, y1 - y0);
  return [(x1 - x0) / len, (y1 - y0) / len];
};

const RACHIS = polyline(Array.from({ length: 60 }, (_, i) => bez(i / 59)));

// Pinnae: paired leaflets that shrink toward the tip, angled up and out.
// The lowest stretch of stem (the stipe) stays bare, as on a real frond.
const PAIRS = 14;
const leaves: string[] = [];
const ribs: string[] = [];
for (let i = 0; i < PAIRS; i++) {
  for (const side of [-1, 1]) {
    const t = 0.2 + (i / PAIRS) * 0.76 + (side === 1 ? 0.022 : 0);
    const [bx, by] = bez(t);
    const [tx, ty] = tangent(t);
    const [nx, ny] = [-ty * side, tx * side]; // normal, to this side
    const ang = (62 * Math.PI) / 180;
    const dx = Math.cos(ang) * tx + Math.sin(ang) * nx;
    const dy = Math.cos(ang) * ty + Math.sin(ang) * ny;
    const L = 84 * (1 - t) ** 0.8 + 6;
    const w = L * 0.15;
    const [ex, ey] = [bx + dx * L, by + dy * L];
    const [mx, my] = [bx + dx * L * 0.48, by + dy * L * 0.48];
    const [px, py] = [-dy * w, dx * w];
    leaves.push(
      `M${fmt(bx)} ${fmt(by)} Q${fmt(mx + px)} ${fmt(my + py)} ${fmt(ex)} ${fmt(ey)} Q${fmt(mx - px)} ${fmt(my - py)} ${fmt(bx)} ${fmt(by)}`,
    );
    ribs.push(`M${fmt(bx)} ${fmt(by)} L${fmt(bx + dx * L * 0.9)} ${fmt(by + dy * L * 0.9)}`);
  }
}

/** Biology · fern frond, with a young fiddlehead uncurling at its foot. Sways on hover. */
export function Fern({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round">
      <g className="part fern-frond">
        <path d={RACHIS} strokeWidth={1.2} />
        <path d={leaves.join(" ")} strokeWidth={0.7} />
        <path d={ribs.join(" ")} strokeWidth={0.35} />
      </g>

      {/* fiddlehead, low on the right, clear of the frond */}
      <path d="M122 228 C132 220 150 214 158 206" />
      <path d={spiral(158, 198, 8, 1.2, 1.6, Math.PI / 2, 1)} />
      <path d="M80 228 H160" strokeWidth={0.6} />
      <path d="M90 232 L95 228 M110 233 L116 228 M132 233 L138 228 M150 232 L155 228" strokeWidth={0.4} />
    </svg>
  );
}
