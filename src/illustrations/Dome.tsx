import { useId } from "react";
import { arcPoints, fmt, polar, polyline } from "./geometry";
import type { IllustrationProps } from "./registry";

// A low drum under a wide dome, so it reads as a dome rather than a doorway.
const CX = 120;
const CY = 148;
const R_IN = 78;
const R_OUT = 90;
const ROW1 = R_IN - 12;
const ROW2 = R_IN - 24;

const shell = (r: number, gap: number) =>
  `${polyline(arcPoints(CX, CY, r, 180, 270 - gap))} ${polyline(arcPoints(CX, CY, r, 270 + gap, 360))}`;

const segment = (r0: number, r1: number, a: number) => {
  const [x0, y0] = polar(CX, CY, r0, a);
  const [x1, y1] = polar(CX, CY, r1, a);
  return `M${fmt(x0)} ${fmt(y0)} L${fmt(x1)} ${fmt(y1)}`;
};

// Two rows of coffers on the inner surface, either side of the oculus.
const COFFERS = [
  polyline(arcPoints(CX, CY, ROW1, 184, 256)),
  polyline(arcPoints(CX, CY, ROW1, 284, 356)),
  polyline(arcPoints(CX, CY, ROW2, 192, 250)),
  polyline(arcPoints(CX, CY, ROW2, 290, 348)),
  ...[190, 200, 210, 220, 230, 240, 250, 290, 300, 310, 320, 330, 340, 350].map((a) => segment(ROW1, R_IN, a)),
  ...[195, 205, 215, 225, 235, 245, 295, 305, 315, 325, 335, 345].map((a) => segment(ROW2, ROW1, a)),
].join(" ");

// Stepped rings on the outside, near the base.
const STEPS = [196, 210, 344, 330]
  .map((a) => {
    const [x, y] = polar(CX, CY, R_OUT, a);
    return x < CX ? `M${fmt(x - 6)} ${fmt(y)} H${fmt(x)}` : `M${fmt(x)} ${fmt(y)} H${fmt(x + 6)}`;
  })
  .join(" ");

// The cut shell, as two closed pieces either side of the oculus (used as a clip for its hatching).
const SHELL_CUT = (() => {
  const piece = (o0: number, o1: number, i0: number, i1: number) =>
    `${polyline(arcPoints(CX, CY, R_OUT, o0, o1))} ${polyline(arcPoints(CX, CY, R_IN, i0, i1)).replace(/^M/, "L")} Z`;
  return `${piece(180, 264, 262, 180)} ${piece(276, 360, 360, 278)}`;
})();
const SHELL_HATCH = Array.from({ length: 52 }, (_, i) => -90 + i * 6)
  .map((x) => `M${x} 52 L${x + 96} 148`)
  .join(" ");

// Section hatching inside the drum walls.
const HATCH = Array.from({ length: 5 }, (_, i) => 158 + i * 12)
  .map((y) => `M30 ${y + 8} L42 ${y} M198 ${y + 8} L210 ${y}`)
  .join(" ");

/** Architecture · coffered dome in section with an oculus. On hover the beam of light swings. */
export function Dome({ className }: IllustrationProps) {
  const clipId = `dome-cut-${useId().replace(/:/g, "")}`;
  const [ix0, iy0] = polar(CX, CY, R_IN, 262);
  const [ox0, oy0] = polar(CX, CY, R_OUT, 264);
  const [ix1, iy1] = polar(CX, CY, R_IN, 278);
  const [ox1, oy1] = polar(CX, CY, R_OUT, 276);
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round">
      <defs data-nodraw>
        <clipPath id={clipId}>
          <path d={SHELL_CUT} />
        </clipPath>
      </defs>

      {/* dome shell with the oculus; the cut is hatched, as in an architectural section */}
      <path d={SHELL_HATCH} strokeWidth={0.35} clipPath={`url(#${clipId})`} />
      <path d={shell(R_IN, 8)} />
      <path d={shell(R_OUT, 6)} />
      <path d={`M${fmt(ix0)} ${fmt(iy0)} L${fmt(ox0)} ${fmt(oy0)} M${fmt(ix1)} ${fmt(iy1)} L${fmt(ox1)} ${fmt(oy1)}`} />
      <path d={COFFERS} strokeWidth={0.5} />
      <path d={STEPS} strokeWidth={0.7} />

      {/* drum walls, cut in section, with a ledge at the springing line */}
      <path d="M30 218 V148 M42 218 V148 M198 218 V148 M210 218 V148" />
      <path d="M22 148 H42 V152 H24 Z M198 148 H218 V152 H198 Z" strokeWidth={0.8} />
      <path d={HATCH} strokeWidth={0.4} />

      {/* columns inside */}
      <path d="M54 218 V178 M58 218 V178 M182 218 V178 M186 218 V178" strokeWidth={0.7} />
      <path d="M50 178 H62 M50 174 H62 M178 178 H190 M178 174 H190" strokeWidth={0.7} />

      {/* light from the oculus */}
      <g className="part dome-beam">
        <path d="M114 72 L98 218 M126 72 L142 218" strokeWidth={0.45} />
        <ellipse cx={120} cy={218} rx={22} ry={3.5} strokeWidth={0.6} />
      </g>

      <path d="M24 218 H216" />
    </svg>
  );
}
