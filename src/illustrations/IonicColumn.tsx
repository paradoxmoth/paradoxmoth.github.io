import { fmt, spiral } from "./geometry";
import type { IllustrationProps } from "./registry";

// Shaft: 90–150 at the foot, 94–146 under the capital, with a little entasis.
const FLUTES = Array.from({ length: 6 }, (_, i) => {
  const k = (i + 1) / 7;
  return `M${fmt(90 + 60 * k)} 192 L${fmt(94 + 52 * k)} 80`;
}).join(" ");

const EGGS = [100, 110, 120, 130, 140];

/** Architecture · Ionic column. The two volutes turn on hover. */
export function IonicColumn({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round">
      {/* architrave hint + abacus */}
      <path d="M66 36 H174" strokeWidth={0.6} />
      <path d="M76 44 H164 V50 H76 Z" />

      {/* canalis between the volutes, echinus with egg moulding, astragal */}
      <path d="M86 54 H154" />
      <path d="M98 66 Q120 70 142 66" strokeWidth={0.7} />
      {EGGS.map((x) => (
        <ellipse key={x} cx={x} cy={71} rx={3.4} ry={3.8} strokeWidth={0.7} />
      ))}
      <path d="M94 77 H146" />

      <g className="part column-volute-l">
        <path d={spiral(86, 66, 12, 2.4, 2.25, -Math.PI / 2, -1)} />
        <circle cx={86} cy={66} r={1.6} />
      </g>
      <g className="part column-volute-r">
        <path d={spiral(154, 66, 12, 2.4, 2.25, -Math.PI / 2, 1)} />
        <circle cx={154} cy={66} r={1.6} />
      </g>

      {/* shaft */}
      <path d="M94 80 Q87 136 90 192" />
      <path d="M146 80 Q153 136 150 192" />
      <path d={FLUTES} strokeWidth={0.55} />

      {/* Attic base */}
      <path d="M88 194 H152" />
      <path d="M86 194 Q82 199 86 202 H154 Q158 199 154 194" />
      <path d="M90 205 H150" strokeWidth={0.6} />
      <path d="M84 206 Q78 211 84 214 H156 Q162 211 156 206" />
      <path d="M78 214 H162 V222 H78 Z" />

      {/* stylobate */}
      <path d="M64 222 H176 V228 H64 Z M56 228 H184 V234 H56 Z" />
    </svg>
  );
}
