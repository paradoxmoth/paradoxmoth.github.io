import { arcPoints, fmt, polyline, type Pt } from "./geometry";
import type { IllustrationProps } from "./registry";

const PHI = (1 + Math.sqrt(5)) / 2;

// Cut squares off a golden rectangle — left, top, right, bottom, repeat — and join
// a quarter circle through each square to get the spiral.
const W = 200;
const H = W / PHI;
const squares: string[] = [];
const centres: Pt[] = [];
const spiralPts: Pt[] = [];
{
  let x = 20;
  let y = 120 - H / 2;
  let w = W;
  let h = H;
  for (let i = 0; i < 10; i++) {
    const s = Math.min(w, h);
    let sq: [number, number];
    let c: Pt;
    let a0: number;
    switch (i % 4) {
      case 0: // square on the left
        sq = [x, y];
        c = [x + s, y + s];
        a0 = 180;
        x += s;
        w -= s;
        break;
      case 1: // on top
        sq = [x, y];
        c = [x, y + s];
        a0 = 270;
        y += s;
        h -= s;
        break;
      case 2: // on the right
        sq = [x + w - s, y];
        c = [x + w - s, y];
        a0 = 0;
        w -= s;
        break;
      default: // at the bottom
        sq = [x, y + h - s];
        c = [x + s, y + h - s];
        a0 = 90;
        h -= s;
    }
    if (i > 0) squares.push(`M${fmt(sq[0])} ${fmt(sq[1])} h${fmt(s)} v${fmt(s)} h${fmt(-s)} Z`);
    centres.push(c);
    spiralPts.push(...arcPoints(c[0], c[1], s, a0, a0 + 90));
  }
}

const SPIRAL = polyline(spiralPts);
const FRAME = `M20 ${fmt(120 - H / 2)} h${W} v${fmt(H)} h${-W} Z`;

/** Geometry · golden rectangle and spiral. On hover the spiral is inked over. */
export function GoldenSpiral({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round">
      <path d={FRAME} />
      <path d={squares.join(" ")} strokeWidth={0.55} />
      <path d={SPIRAL} strokeWidth={0.9} />
      {centres.slice(0, 5).map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={1.2} strokeWidth={0.6} />
      ))}
      {/* construction diagonals of the first two rectangles */}
      <path d={`M20 ${fmt(120 - H / 2)} L220 ${fmt(120 + H / 2)} M${fmt(20 + H)} ${fmt(120 + H / 2)} L220 ${fmt(120 - H / 2)}`} strokeWidth={0.3} />
      <path className="trace" d={SPIRAL} pathLength={1} strokeWidth={2} data-nodraw />
    </svg>
  );
}
