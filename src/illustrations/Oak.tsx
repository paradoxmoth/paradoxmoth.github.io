import { fmt } from "./geometry";
import type { IllustrationProps } from "./registry";

// A small fixed-seed generator, so the tree is irregular but always the same tree.
const seeded = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

function grow(seed: number, x: number, y: number, angle: number, length: number, depth: number, spread: number, droop: number) {
  const rnd = seeded(seed);
  const levels: string[][] = Array.from({ length: depth }, () => []);
  const tips: [number, number][] = [];
  const branch = (x0: number, y0: number, a: number, len: number, d: number) => {
    const x1 = x0 + Math.cos(a) * len;
    const y1 = y0 + Math.sin(a) * len;
    const bend = (rnd() - 0.5) * len * 0.35;
    const mx = (x0 + x1) / 2 - Math.sin(a) * bend;
    const my = (y0 + y1) / 2 + Math.cos(a) * bend;
    levels[d].push(`M${fmt(x0)} ${fmt(y0)} Q${fmt(mx)} ${fmt(my)} ${fmt(x1)} ${fmt(y1)}`);
    if (d + 1 === depth) {
      tips.push([x1, y1]);
      return;
    }
    const n = d < 2 ? 3 : 2;
    for (let i = 0; i < n; i++) {
      const off = (i - (n - 1) / 2) * spread * (0.85 + rnd() * 0.3);
      branch(x1, y1, a + off + Math.cos(a) * droop, len * (0.7 + rnd() * 0.14), d + 1);
    }
  };
  branch(x, y, angle, length, 0);
  return { levels: levels.map((l) => l.join(" ")), tips };
}

const CROWN = grow(11, 120, 144, -Math.PI / 2, 33, 6, 0.72, 0.06);
const ROOTS = [
  grow(5, 114, 172, Math.PI * 0.8, 20, 4, 0.6, -0.1),
  grow(8, 120, 174, Math.PI * 0.5, 15, 4, 0.62, 0),
  grow(9, 126, 172, Math.PI * 0.2, 20, 4, 0.6, -0.1),
];
const LEAVES = CROWN.tips.map(([x, y]) => `M${fmt(x - 2)} ${fmt(y)} q2 -3.5 4 0 q-2 3 -4 0`).join(" ");
const WEIGHTS = [2.2, 1.5, 1, 0.7, 0.5, 0.4];

/** Biology · an oak with its roots. On hover the crown stirs. */
export function Oak({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round">
      <g className="part oak-crown">
        {/* level 0 is the trunk, drawn in outline below */}
        {CROWN.levels.slice(1).map((d, i) => (
          <path key={i} d={d} strokeWidth={WEIGHTS[i]} />
        ))}
        <path d={LEAVES} strokeWidth={0.45} />
      </g>

      {/* trunk */}
      <path d="M116.5 107 C115 134 115 158 103 172 M123.5 107 C125 134 125 158 137 172 M116.5 107 Q120 114 123.5 107" strokeWidth={1.2} />
      <path d="M119 118 C119 142 118 160 113 171 M122 124 C122 146 122 162 127 171 M120.5 136 V172" strokeWidth={0.45} />

      {/* ground line, and the roots beneath it */}
      <path d="M34 172 H206" />
      {ROOTS.map(({ levels }, r) => (
        <path key={r} d={levels.join(" ")} strokeWidth={0.6} />
      ))}
      <path d="M44 177 H60 M52 181 H64 M176 177 H194 M172 181 H186" strokeWidth={0.4} />
    </svg>
  );
}
