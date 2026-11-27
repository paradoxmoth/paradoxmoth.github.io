import { fmt } from "./geometry";
import type { IllustrationProps } from "./registry";

/** Right-hand pair of wings; the left pair is the same drawing mirrored. */
function Wings() {
  return (
    <>
      {/* forewing */}
      <path d="M124 92 C150 72 186 58 212 62 C206 80 196 96 186 108 C162 116 140 116 125 114 Z" />
      <path d="M126 94 C152 76 184 64 208 64" strokeWidth={0.5} />
      <path d="M126 100 Q160 84 204 68 M126 106 Q158 102 188 104 M134 112 Q164 104 196 90" strokeWidth={0.45} />
      <ellipse cx={166} cy={90} rx={7} ry={5} />
      <circle cx={166} cy={90} r={2.2} />

      {/* hindwing with its long tail */}
      <path d="M125 116 C160 116 182 136 172 156 C166 170 156 190 152 224 C146 196 140 176 132 160 C128 150 124 140 124 134 Z" />
      <path d="M126 124 Q150 130 166 150 M126 130 Q140 160 150 204" strokeWidth={0.45} />
      <ellipse cx={156} cy={142} rx={6} ry={5} />
      <circle cx={156} cy={142} r={1.8} />
    </>
  );
}

/** Feathery antenna: a main stem with short barbs on both sides. */
function antenna(dir: 1 | -1): string {
  const p0: [number, number] = [120 + 2 * dir, 81];
  const c: [number, number] = [120 + 12 * dir, 62];
  const p1: [number, number] = [120 + 26 * dir, 50];
  const at = (t: number): [number, number] => [
    (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * c[0] + t ** 2 * p1[0],
    (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * c[1] + t ** 2 * p1[1],
  ];
  let d = `M${p0[0]} ${p0[1]} Q${c[0]} ${c[1]} ${p1[0]} ${p1[1]}`;
  for (let i = 1; i <= 8; i++) {
    const t = i / 9;
    const [x, y] = at(t);
    const len = 4.5 * (1 - t * 0.6);
    d += ` M${fmt(x)} ${fmt(y)} l${fmt(-len * 0.8)} ${fmt(-len * 0.6)} M${fmt(x)} ${fmt(y)} l${fmt(len * 0.8)} ${fmt(-len * 0.6)}`;
  }
  return d;
}

const SEGMENTS = [116, 122, 128, 134, 140].map((y) => `M116 ${y} Q120 ${y + 2} 124 ${y}`).join(" ");

/** Biology · luna moth, with long hindwing tails. On hover it beats its wings twice. */
export function LunaMoth({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round">
      <g className="luna-wing-l">
        <g transform="matrix(-1 0 0 1 240 0)">
          <Wings />
        </g>
      </g>
      <g className="luna-wing-r">
        <Wings />
      </g>

      {/* body */}
      <path d={`${antenna(1)} ${antenna(-1)}`} strokeWidth={0.5} />
      <circle cx={120} cy={84} r={4.5} />
      <ellipse cx={120} cy={100} rx={6} ry={10} />
      <ellipse cx={120} cy={128} rx={4.5} ry={18} />
      <path d={SEGMENTS} strokeWidth={0.45} />
    </svg>
  );
}
