import type { IllustrationProps } from "./registry";

// Courses of masonry across the tapering tower.
const half = (y: number) => 13 + ((y - 84) / 110) * 11;
const COURSES = Array.from({ length: 9 }, (_, i) => 95 + i * 11)
  .map((y) => `M${(120 - half(y)).toFixed(1)} ${y} Q120 ${y + 4} ${(120 + half(y)).toFixed(1)} ${y}`)
  .join(" ");
const SHADE = Array.from({ length: 24 }, (_, i) => 90 + i * 4.3)
  .map((y) => `M${(120 + half(y) * 0.5).toFixed(1)} ${(y + 2.5).toFixed(1)} L${(120 + half(y) - 0.8).toFixed(1)} ${y.toFixed(1)}`)
  .join(" ");

/** Architecture · lighthouse on its rock. On hover the beams sweep. */
export function Lighthouse({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round">
      {/* beams, turning around the lamp */}
      <g className="part lighthouse-beam">
        <path d="M108 57 L22 34 M108 63 L22 86 M132 57 L218 34 M132 63 L218 86" strokeWidth={0.6} />
        <path d="M100 59 L34 52 M100 61 L34 68 M140 59 L206 52 M140 61 L206 68" strokeWidth={0.35} />
      </g>

      {/* lantern room, roof and finial */}
      <path d="M109 48 H131 V74 H109 Z" />
      <path d="M116.5 48 V74 M123.5 48 V74" strokeWidth={0.5} />
      <path d="M105 48 H135 Q130 36 120 33 Q110 36 105 48 Z" />
      <path d="M120 33 V24" />
      <circle cx={120} cy={22} r={2} />
      <circle cx={120} cy={60} r={3.5} strokeWidth={0.8} />

      {/* gallery */}
      <path d="M100 74 H140 V78 H100 Z M103 78 L108 84 H132 L137 78" />
      <path d="M100 66 H109 M131 66 H140 M100 66 V74 M104.5 66 V74 M135.5 66 V74 M140 66 V74" strokeWidth={0.6} />

      {/* tower */}
      <path d="M107 84 L96 194 M133 84 L144 194" strokeWidth={1.2} />
      <path d={COURSES} strokeWidth={0.45} />
      <path d={SHADE} strokeWidth={0.35} />
      <path d="M117 108 V102 Q120 98 123 102 V108 Z M117 138 V132 Q120 128 123 132 V138 Z" strokeWidth={0.8} />
      <path d="M113 194 V178 Q120 169 127 178 V194" />

      {/* rock and sea */}
      <path d="M52 212 L64 203 L74 204 L84 195 L96 194 H144 L158 196 L166 204 L180 205 L190 212" />
      <path d="M78 204 L84 210 M100 199 L108 208 L104 212 M138 199 L132 206 L140 212 M160 201 L156 210" strokeWidth={0.5} />
      <path d="M24 213 q6 -4 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0" strokeWidth={0.7} />
      <path d="M48 221 q6 -3 12 0 t12 0 t12 0 M132 221 q6 -3 12 0 t12 0 t12 0 t12 0" strokeWidth={0.45} />
    </svg>
  );
}
