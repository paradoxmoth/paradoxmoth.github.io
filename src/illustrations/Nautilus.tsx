import { fmt, logPoint, polyline, type Pt } from "./geometry";
import type { IllustrationProps } from "./registry";

// Logarithmic spiral r = A·e^(Bθ): roughly the growth of a real nautilus shell.
// Pole placed so the shell's bounding box is centred on (120, 120).
const CX = 147;
const CY = 131;
const A = 6.4;
const B = 0.19;
const ROT = 0.6;
const T_END = 5.1 * Math.PI;

const at = (theta: number, r?: number): Pt => logPoint(CX, CY, A, B, theta, ROT, r);
const radius = (theta: number) => A * Math.exp(B * theta);

const OUTER = polyline(Array.from({ length: 260 }, (_, i) => at(Math.PI + ((T_END - Math.PI) * i) / 259)));

// Septa (chamber walls) join one whorl to the one inside it, curving back toward the centre.
const SEPTA = Array.from({ length: 22 }, (_, i) => T_END - 0.55 - i * 0.36)
  .filter((t) => t - 2 * Math.PI > Math.PI * 1.2)
  .map((t) => {
    const [x1, y1] = at(t);
    const [x0, y0] = at(t - 2 * Math.PI);
    const [cx, cy] = at(t - 0.4, (radius(t) + radius(t - 2 * Math.PI)) / 2);
    return `M${fmt(x1)} ${fmt(y1)} Q${fmt(cx)} ${fmt(cy)} ${fmt(x0)} ${fmt(y0)}`;
  })
  .join(" ");

// The aperture: a fuller curve closing the last whorl.
const APERTURE = (() => {
  const [x1, y1] = at(T_END);
  const [x0, y0] = at(T_END - 2 * Math.PI);
  const [cx, cy] = at(T_END + 0.35, (radius(T_END) + radius(T_END - 2 * Math.PI)) / 2);
  return `M${fmt(x1)} ${fmt(y1)} Q${fmt(cx)} ${fmt(cy)} ${fmt(x0)} ${fmt(y0)}`;
})();

/** Biology · nautilus shell in section. Rolls slightly on hover. */
export function Nautilus({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round">
      <g className="part nautilus-shell">
        <path d={OUTER} strokeWidth={1.2} />
        <path d={APERTURE} />
        <path d={SEPTA} strokeWidth={0.6} />
      </g>
    </svg>
  );
}
