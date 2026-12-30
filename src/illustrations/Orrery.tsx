import { ticks } from "./geometry";
import type { IllustrationProps } from "./registry";

const C = 120;

/** Geometry · the planets on their orbits, seen from above. On hover each turns at its own pace. */
export function Orrery({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round">
      {/* graduated outer ring */}
      <circle cx={C} cy={C} r={102} />
      <circle cx={C} cy={C} r={95} strokeWidth={0.5} />
      <path d={ticks(C, C, 98, 102, 72, 6, 95)} strokeWidth={0.45} />

      {/* sun */}
      <circle cx={C} cy={C} r={9} />
      <path d={ticks(C, C, 11.5, 15, 16, 2, 10)} strokeWidth={0.7} />
      <path d="M114 117 L119 112 M113 122 L123 112 M115 125 L126 114 M119 127 L128 118" strokeWidth={0.4} />

      <g className="part orrery-1">
        <circle cx={C} cy={C} r={26} strokeWidth={0.5} />
        <circle className="body" cx={146} cy={C} r={3} />
      </g>
      <g className="part orrery-2">
        <circle cx={C} cy={C} r={43} strokeWidth={0.5} />
        <g transform="rotate(215 120 120)">
          <circle className="body" cx={163} cy={C} r={5} />
          <circle cx={163} cy={C} r={9.5} strokeWidth={0.4} />
          <circle className="body" cx={172.5} cy={C} r={1.5} strokeWidth={0.7} />
        </g>
      </g>
      <g className="part orrery-3">
        <circle cx={C} cy={C} r={61} strokeWidth={0.5} />
        <g transform="rotate(100 120 120)">
          <circle className="body" cx={181} cy={C} r={7.5} />
          <path d="M178 113.5 V126.5 M181 112.5 V127.5 M184 113.5 V126.5" strokeWidth={0.4} />
        </g>
      </g>
      <g className="part orrery-4">
        <circle cx={C} cy={C} r={81} strokeWidth={0.5} />
        <g transform="rotate(-42 120 120)">
          <ellipse className="body" cx={201} cy={C} rx={4.5} ry={12.5} strokeWidth={0.7} />
          <circle className="body" cx={201} cy={C} r={6} />
        </g>
      </g>
    </svg>
  );
}
