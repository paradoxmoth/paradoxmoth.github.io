import { arcPoints, fmt, polar, polyline } from "./geometry";
import type { IllustrationProps } from "./registry";

const SPRING = 150; // springing line of the arches
// from/to: where each outer ring starts and stops, so neighbours meet above the piers.
const ARCHES = [
  { cx: 58, r: 26, from: 186, to: 331 },
  { cx: 120, r: 30, from: 207, to: 333 },
  { cx: 182, r: 26, from: 209, to: 354 },
];

const RINGS = ARCHES.map(({ cx, r, from, to }) => `${polyline(arcPoints(cx, SPRING, r, 180, 360))} ${polyline(arcPoints(cx, SPRING, r + 7, from, to))}`);

const VOUSSOIRS = ARCHES.map(({ cx, r, from, to }) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = from + ((to - from) * i) / 9;
    const [x0, y0] = polar(cx, SPRING, r, a);
    const [x1, y1] = polar(cx, SPRING, r + 7, a);
    return `M${fmt(x0)} ${fmt(y0)} L${fmt(x1)} ${fmt(y1)}`;
  }).join(" "),
).join(" ");

// Piers stand between the arches; each has a pointed cutwater at the foot.
const PIERS = [
  [84, 90],
  [150, 156],
]
  .map(([a, b]) => `M${a} ${SPRING} V186 L${(a + b) / 2} 192 L${b} 186 V${SPRING} M${a - 2} ${SPRING} H${b + 2}`)
  .join(" ");

const BALUSTERS = Array.from({ length: 31 }, (_, i) => {
  const x = 30 + i * 6;
  const y = 101 + ((x - 120) / 100) ** 2 * 9;
  return `M${x} ${fmt(y)} V${fmt(y + 9)}`;
}).join(" ");

const wave = (y: number, x0: number, n: number) =>
  `M${x0} ${y} ${Array.from({ length: n }, () => "q5 -3 10 0 t10 0").join(" ")}`;

/** Architecture · three-arched stone bridge. On hover the water moves beneath it. */
export function Bridge({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round">
      {/* parapet and roadway, gently humped */}
      <path d="M16 110 Q120 90 224 110" strokeWidth={1.2} />
      <path d="M16 119 Q120 99 224 119" />
      <path d="M16 123 Q120 103 224 123" strokeWidth={0.5} />
      <path d={BALUSTERS} strokeWidth={0.6} />

      {RINGS.map((d) => (
        <path key={d} d={d} />
      ))}
      <path d={VOUSSOIRS} strokeWidth={0.5} />
      <path d={PIERS} />
      <path d="M85 160 H89 M85 168 H89 M85 176 H89 M151 160 H155 M151 168 H155 M151 176 H155" strokeWidth={0.5} />

      {/* banks */}
      <path d="M32 150 V186 M208 150 V186 M16 110 V186 M224 110 V186" />
      <path d="M18 134 H27 M20 144 H30 M18 154 H30 M20 164 H31 M18 174 H31 M213 134 H222 M210 144 H220 M210 154 H222 M209 164 H220 M209 174 H222" strokeWidth={0.45} />

      <g className="bridge-water">
        <path d={wave(196, 24, 9)} strokeWidth={0.7} />
        <path d={wave(204, 40, 8)} strokeWidth={0.5} />
        <path d={wave(212, 62, 6)} strokeWidth={0.4} />
      </g>

      {/* two birds, far off */}
      <path d="M92 62 Q97 57 101 62 Q105 57 110 62 M126 48 Q130 44 133 48 Q136 44 140 48" strokeWidth={0.6} />
    </svg>
  );
}
