import { arcPoints, fmt, polar, polyline } from "./geometry";
import type { IllustrationProps } from "./registry";

const CX = 120;
const CY = 124;
const R_IN = 40; // intrados
const R_OUT = 62; // extrados
const R_KEY = 71; // keystone top

// Nine voussoirs of 20° each; the middle one (260°–280°) is the keystone.
const VOUSSOIRS = [1, 2, 3, 6, 7, 8]
  .map((k) => {
    const [x0, y0] = polar(CX, CY, R_IN, 180 + k * 20);
    const [x1, y1] = polar(CX, CY, R_OUT, 180 + k * 20);
    return `M${fmt(x0)} ${fmt(y0)} L${fmt(x1)} ${fmt(y1)}`;
  })
  .join(" ");

const arc = (r: number) => `${polyline(arcPoints(CX, CY, r, 180, 260))} ${polyline(arcPoints(CX, CY, r, 280, 360))}`;

const KEYSTONE = (() => {
  const [ax, ay] = polar(CX, CY, R_KEY, 260);
  const [bx, by] = polar(CX, CY, R_KEY, 280);
  const bottom = arcPoints(CX, CY, R_IN, 280, 260);
  return `M${fmt(ax)} ${fmt(ay)} L${fmt(bx)} ${fmt(by)} ${polyline(bottom).replace(/^M/, "L")} Z`;
})();

// Masonry courses with staggered joints on each pier.
function pier(x0: number) {
  const courses = [146, 166, 186, 206].map((y) => `M${x0} ${y} H${x0 + 30}`).join(" ");
  const joints = [
    [146, 166, 12],
    [166, 186, 20],
    [186, 206, 12],
    [206, 222, 20],
    [130, 146, 20],
  ]
    .map(([a, b, dx]) => `M${x0 + dx} ${a} V${b}`)
    .join(" ");
  return `${courses} ${joints}`;
}

/** Architecture · Roman arch with voussoirs. On hover the keystone lifts a little. */
export function Arch({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round">
      {/* cornice and spandrel walls */}
      <path d="M32 44 H208 M36 50 H204" />
      <path d="M46 124 V50 M194 124 V50" strokeWidth={0.8} />

      {/* arch ring */}
      <path d={arc(R_IN)} />
      <path d={arc(R_OUT)} />
      <path d={VOUSSOIRS} strokeWidth={0.7} />
      <g className="arch-keystone">
        <path d={KEYSTONE} />
      </g>

      {/* imposts and piers */}
      <path d="M46 130 H84 V124 H46 Z M156 130 H194 V124 H156 Z" />
      <path d="M50 222 V130 M80 222 V130 M160 222 V130 M190 222 V130" />
      <path d={`${pier(50)} ${pier(160)}`} strokeWidth={0.5} />

      {/* the view through the arch, and the ground */}
      <path d="M80 196 Q100 190 118 194 T160 192" strokeWidth={0.4} />
      <path d="M30 222 H210" />
      <path d="M40 228 L46 222 M64 228 L70 222 M170 228 L176 222 M194 228 L200 222" strokeWidth={0.5} />
    </svg>
  );
}
