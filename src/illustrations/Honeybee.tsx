import { fmt, polar, polyline } from "./geometry";
import type { IllustrationProps } from "./registry";

const S = 16;
const hexagon = (cx: number, cy: number, r: number) => `${polyline(Array.from({ length: 6 }, (_, i) => polar(cx, cy, r, i * 60 - 30)))} Z`;

// Comb cells in the corners, kept clear of the bee.
const DX = S * Math.sqrt(3);
const CELLS: [number, number][] = [];
for (let row = 0; row < 9; row++) {
  for (let col = 0; col < 9; col++) {
    const x = 22 + col * DX + (row % 2 ? DX / 2 : 0);
    const y = 28 + row * S * 1.5;
    const corner = (x + y < 118 && y < 60) || x + y > 366;
    if (corner && x < 224 && y < 224) CELLS.push([x, y]);
  }
}

const LEFT = {
  fore: "M112 98 C86 66 42 60 32 78 C26 94 72 112 112 106 Z",
  hind: "M112 108 C84 108 56 122 58 136 C64 148 98 132 113 114 Z",
  veins: "M112 101 C88 82 60 74 40 78 M100 97 C84 98 64 94 48 92 M88 84 L80 97 M70 77 L64 94 M110 111 C92 116 76 124 66 134",
  legs: "M110 92 L94 84 L88 70 M109 116 L88 146 L80 164 M112 120 L98 158 L92 182",
  antenna: "M115 74 Q108 64 98 58",
};

function Half() {
  return (
    <>
      <path d={LEFT.legs} strokeWidth={1.1} />
      <path d={LEFT.antenna} />
    </>
  );
}

const Wing = () => (
  <>
    <path d={LEFT.fore} />
    <path d={LEFT.hind} strokeWidth={0.8} />
    <path d={LEFT.veins} strokeWidth={0.4} />
  </>
);

const FUZZ = Array.from({ length: 22 }, (_, i) => {
  const [x0, y0] = polar(120, 104, 13, i * 16.36);
  const [x1, y1] = polar(120, 104, 17.5, i * 16.36 + 6);
  return `M${fmt(x0)} ${fmt(y0)} L${fmt(x1)} ${fmt(y1)}`;
}).join(" ");

const MIRROR = "matrix(-1 0 0 1 240 0)";

/** Biology · honeybee over its comb. On hover the wings beat. */
export function Honeybee({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round">
      {CELLS.map(([x, y]) => (
        <path key={`${x}-${y}`} d={`${hexagon(x, y, S)} ${hexagon(x, y, S - 4)}`} strokeWidth={0.5} />
      ))}

      <Half />
      <g transform={MIRROR}>
        <Half />
      </g>

      <g className="bee-wing">
        <Wing />
      </g>
      <g transform={MIRROR}>
        <g className="bee-wing">
          <Wing />
        </g>
      </g>

      {/* head */}
      <path d="M110 82 Q110 71 120 71 Q130 71 130 82 Q128 90 120 91 Q112 90 110 82 Z" />
      <ellipse cx={112.5} cy={80} rx={2.5} ry={5} strokeWidth={0.8} />
      <ellipse cx={127.5} cy={80} rx={2.5} ry={5} strokeWidth={0.8} />

      {/* thorax */}
      <circle cx={120} cy={104} r={13} />
      <path d={FUZZ} strokeWidth={0.5} />

      {/* banded abdomen */}
      <path d="M112 119 C100 130 102 160 120 180 C138 160 140 130 128 119 Q120 115 112 119 Z" strokeWidth={1.2} />
      <path d="M106 128 Q120 135 134 128 M104.5 138 Q120 146 135.5 138 M106 149 Q120 157 134 149 M110 160 Q120 167 130 160" />
      <path d="M105.5 131 Q120 138 134.5 131 M105 134 Q120 141 135 134 M105 142 Q120 150 135 142 M105.5 145 Q120 153 134.5 145 M107.5 153 Q120 161 132.5 153 M109 156.5 Q120 164 131 156.5" strokeWidth={0.5} />
      <path d="M120 180 V185" />
    </svg>
  );
}
