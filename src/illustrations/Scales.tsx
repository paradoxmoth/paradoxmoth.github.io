import type { IllustrationProps } from "./registry";

/** Philosophy · balance scales. Beam tilts with --tilt; the pans counter-rotate to hang straight. */
function Pan({ x, side }: { x: number; side: "l" | "r" }) {
  return (
    <g className={`part scales-pan-${side}`}>
      <path d={`M${x} 67 L${x - 18} 130 M${x} 67 L${x + 18} 130 M${x} 67 V130`} strokeWidth={0.6} />
      <path d={`M${x - 22} 130 H${x + 22} Q${x + 18} 146 ${x} 148 Q${x - 18} 146 ${x - 22} 130 Z`} />
      <path d={`M${x - 14} 136 L${x - 10} 140 M${x - 8} 137 L${x - 4} 142 M${x - 2} 138 L${x + 2} 143 M${x + 4} 138 L${x + 8} 142`} strokeWidth={0.5} />
    </g>
  );
}

export function Scales({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 240" className={`scales ${className ?? ""}`} fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round">
      {/* base and pillar */}
      <path d="M80 226 H160" />
      <path d="M92 226 Q96 213 108 211 H132 Q144 213 148 226" />
      <path d="M100 220 Q104 216 110 215 M130 215 Q136 216 140 220" strokeWidth={0.5} />
      <path d="M116 211 V70 M124 211 V70" />
      <path d="M112 198 H128 M112 194 H128 M113 92 H127" strokeWidth={0.7} />
      <path d="M120 198 V120" strokeWidth={0.4} />
      <circle cx={120} cy={64} r={6} />

      {/* beam with needle */}
      <g className="part scales-beam">
        <path d="M36 64 H204" />
        <path d="M44 61 Q120 55 196 61" strokeWidth={0.6} />
        <circle cx={36} cy={64} r={3} />
        <circle cx={204} cy={64} r={3} />
        <path d="M120 58 V36 M117 39 L120 32 L123 39" />
        {/* Pans live inside the beam so they ride its ends, then counter-rotate to hang plumb. */}
        <Pan x={36} side="l" />
        <Pan x={204} side="r" />
      </g>
    </svg>
  );
}
