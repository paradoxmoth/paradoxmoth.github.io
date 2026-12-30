import { fmt, polar } from "./geometry";
import type { IllustrationProps } from "./registry";

const CX = 108;
const CY = 84;

/** One seed: a stalk from (0,0) out to length l, with a little parachute. Angle in degrees. */
const seed = (x: number, y: number, l: number, a: number) => {
  const [tx, ty] = polar(x, y, l, a);
  const rays = [-60, -36, -12, 12, 36, 60].map((d) => {
    const [ex, ey] = polar(tx, ty, l * 0.32, a + d);
    return `M${fmt(tx)} ${fmt(ty)} L${fmt(ex)} ${fmt(ey)}`;
  });
  return `M${fmt(x)} ${fmt(y)} L${fmt(tx)} ${fmt(ty)} ${rays.join(" ")}`;
};

// The clock, missing the seeds that have already left on the right.
const OUTER = Array.from({ length: 26 }, (_, i) => i * (360 / 26))
  .filter((a) => a < 318 || a > 350)
  .map((a) => seed(...polar(CX, CY, 7, a), 38, a));
const INNER = Array.from({ length: 16 }, (_, i) => 8 + i * 22.5)
  .filter((a) => a < 310 || a > 352)
  .map((a) => seed(...polar(CX, CY, 6, a), 22, a));

// Seeds on the wind.
const LOOSE = [
  { x: 164, y: 62, a: -52 },
  { x: 186, y: 84, a: -38 },
  { x: 192, y: 42, a: -60 },
].map(({ x, y, a }) => seed(x, y, 18, a));

/** Biology · dandelion clock. On hover the loose seeds drift off. */
export function Dandelion({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round">
      {OUTER.map((d) => (
        <path key={d} d={d} strokeWidth={0.55} />
      ))}
      {INNER.map((d) => (
        <path key={d} d={d} strokeWidth={0.4} />
      ))}
      <circle cx={CX} cy={CY} r={6.5} />
      <circle cx={CX} cy={CY} r={3} strokeWidth={0.5} />

      <g className="dandelion-loose">
        {LOOSE.map((d) => (
          <path key={d} d={d} strokeWidth={0.7} />
        ))}
      </g>

      {/* stem */}
      <path d="M106 91 C104 130 112 170 118 214 M110 91 C108 130 116 170 122 214" />

      {/* toothed leaves */}
      <path d="M118 214 C104 206 96 204 90 196 L88 202 L76 190 L75 197 L60 184 L60 190 L42 180 C46 196 58 204 72 208 C88 214 104 214 118 214 Z" />
      <path d="M118 214 C96 208 70 200 42 180" strokeWidth={0.5} />
      <path d="M122 214 C134 204 142 202 148 193 L151 199 L162 186 L164 193 L178 180 L179 186 L198 176 C194 192 182 202 168 207 C152 213 136 214 122 214 Z" />
      <path d="M122 214 C144 208 172 198 198 176" strokeWidth={0.5} />
      <path d="M56 218 H184" strokeWidth={0.6} />
      <path d="M72 222 L77 218 M96 223 L102 218 M136 223 L142 218 M160 222 L165 218" strokeWidth={0.4} />
    </svg>
  );
}
