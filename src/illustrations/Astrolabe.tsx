import { fmt, ticks } from "./geometry";
import type { IllustrationProps } from "./registry";

const C = 120;
const CY = 128;

// Star pointers on the rete: a small flame from the outer ring inward.
const STARS = [-60, 10, 75, 140, 200, 255].map((deg) => {
  const a = (deg * Math.PI) / 180;
  const at = (r: number, da = 0) => [C + r * Math.cos(a + da), CY + r * Math.sin(a + da)] as const;
  const [x0, y0] = at(78, -0.07);
  const [x1, y1] = at(78, 0.07);
  const [tx, ty] = at(63);
  const [cx, cy] = at(70, 0.05);
  return { d: `M${fmt(x0)} ${fmt(y0)} Q${fmt(cx)} ${fmt(cy)} ${fmt(tx)} ${fmt(ty)} L${fmt(x1)} ${fmt(y1)}`, tx, ty };
});

/** Geometry · astrolabe. On hover the rete turns one way and the rule swings the other. */
export function Astrolabe({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round">
      {/* throne and shackle */}
      <circle cx={C} cy={14} r={6} />
      <path d="M106 37 Q108 24 120 21 Q132 24 134 37" />
      <path d="M112 33 Q120 26 128 33" strokeWidth={0.5} />

      {/* mater: limb with degree scale */}
      <circle cx={C} cy={CY} r={96} />
      <circle cx={C} cy={CY} r={88} />
      <path d={ticks(C, CY, 92, 96, 72, 6, 88)} strokeWidth={0.5} />

      {/* plate: equator, tropic, almucantars */}
      <circle cx={C} cy={CY} r={52} strokeWidth={0.6} />
      <circle cx={C} cy={CY} r={34} strokeWidth={0.6} />
      <circle cx={C} cy={112} r={44} strokeWidth={0.5} />
      <circle cx={C} cy={101} r={30} strokeWidth={0.5} />
      <circle cx={C} cy={93} r={16} strokeWidth={0.5} />
      <path d="M32 128 H208 M120 40 V216" strokeWidth={0.35} />

      {/* rete */}
      <g className="part astro-rete">
        <circle cx={C} cy={CY} r={80} />
        <circle cx={C} cy={115} r={55} strokeWidth={1.2} />
        <path d="M40 128 H200" strokeWidth={0.8} />
        <path d="M120 48 V60 M120 170 V208" strokeWidth={0.8} />
        {STARS.map((s, i) => (
          <g key={i}>
            <path d={s.d} strokeWidth={0.8} />
            <circle cx={s.tx} cy={s.ty} r={1.4} />
          </g>
        ))}
      </g>

      {/* rule (alidade), set at an angle */}
      <g transform={`rotate(-28 ${C} ${CY})`}>
        <g className="part astro-rule">
          <path d="M30 126 H210 V130 H30 Z" strokeWidth={0.8} />
          <path d="M44 126 V120 H52 V126 M188 126 V120 H196 V126" strokeWidth={0.7} />
        </g>
      </g>

      <circle cx={C} cy={CY} r={4} />
      <circle cx={C} cy={CY} r={1.2} fill="currentColor" />
    </svg>
  );
}
