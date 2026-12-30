import { arcPoints, fmt, polar, polyline } from "./geometry";
import type { IllustrationProps } from "./registry";

// Euclid I.1: an equilateral triangle from two equal circles.
const Y = 162;
const AX = 92;
const BX = 148;
const R = BX - AX;
const APEX = Y - (R * Math.sqrt(3)) / 2;

// The instrument: needle on A, pencil on B, hinge high above the middle.
const HX = 120;
const HY = 44;
const leg = (x: number, w: number) => {
  const dx = x - HX;
  const dy = Y - HY;
  const len = Math.hypot(dx, dy);
  const [nx, ny] = [(-dy / len) * w, (dx / len) * w];
  const p = (t: number, s: number) => `${fmt(HX + dx * t + nx * s)} ${fmt(HY + dy * t + ny * s)}`;
  return `M${p(0.07, 1)} L${p(0.7, 0.8)} L${p(1, 0)} L${p(0.7, -0.8)} L${p(0.07, -1)} M${p(0.7, 0.8)} L${p(0.7, -0.8)} M${p(0.66, 0.8)} L${p(0.66, -0.8)}`;
};

const LABEL_TICKS = [AX, BX].map((x) => `M${x} ${Y - 3} V${Y + 3}`).join(" ");
const [ARC_X, ARC_Y] = polar(HX, HY, 46, 66);

/** Geometry · compasses over Euclid's first proposition. On hover the triangle is drawn in. */
export function Compasses({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round">
      {/* construction */}
      <circle cx={AX} cy={Y} r={R} strokeWidth={0.7} />
      <circle cx={BX} cy={Y} r={R} strokeWidth={0.7} />
      <path d={`M26 ${Y} H214`} strokeWidth={0.5} />
      <path d={LABEL_TICKS} strokeWidth={0.8} />
      <circle cx={HX} cy={APEX} r={1.8} strokeWidth={0.8} />
      <circle cx={HX} cy={2 * Y - APEX} r={1.8} strokeWidth={0.8} />
      <path d={`M${HX} ${APEX + 4} V${2 * Y - APEX - 4}`} strokeWidth={0.35} />

      <path
        className="trace"
        d={`M${AX} ${Y} L${HX} ${fmt(APEX)} L${BX} ${Y} Z`}
        pathLength={1}
        strokeWidth={1.6}
        data-nodraw
      />

      {/* instrument */}
      <path d={leg(AX, 4)} />
      <path d={leg(BX, 4)} />
      <circle cx={HX} cy={HY} r={9} />
      <circle cx={HX} cy={HY} r={3} strokeWidth={0.6} />
      <path d="M116.5 35.5 V22 H123.5 V35.5 M116.5 26 H123.5 M116.5 30 H123.5" strokeWidth={0.8} />
      <path d={polyline(arcPoints(HX, HY, 46, 66, 114))} strokeWidth={0.8} />
      <circle cx={ARC_X} cy={ARC_Y} r={0.9} strokeWidth={0.6} />
    </svg>
  );
}
