import type { IllustrationProps } from "./registry";

const FACE = "M-36 -40 Q0 -52 36 -40 C40 -4 32 34 0 50 C-32 34 -40 -4 -36 -40 Z";
const HATCH = Array.from({ length: 10 }, (_, i) => -26 + i * 6)
  .map((y) => `M${(33 - Math.max(0, y) * 0.42).toFixed(1)} ${y} L${(26 - Math.max(0, y) * 0.42).toFixed(1)} ${y + 5}`)
  .join(" ");

function Comedy() {
  return (
    <>
      <path d={FACE} strokeWidth={1.2} />
      <path d="M-26 -14 Q-17 -26 -7 -14 Q-17 -18 -26 -14 Z M7 -14 Q17 -26 26 -14 Q17 -18 7 -14 Z" />
      <path d="M-28 -26 Q-17 -36 -6 -27 M6 -27 Q17 -36 28 -26" strokeWidth={0.7} />
      <path d="M-3 -14 Q-6 2 -7 5 Q0 10 7 5 Q6 2 3 -14" strokeWidth={0.7} />
      <path d="M-23 12 Q0 22 23 12 Q17 37 0 38 Q-17 37 -23 12 Z" />
      <path d="M-17 19 Q0 27 17 19" strokeWidth={0.5} />
      <path d="M-28 6 Q-24 10 -26 15 M28 6 Q24 10 26 15" strokeWidth={0.5} />
      <path d={HATCH} strokeWidth={0.4} />
    </>
  );
}

function Tragedy() {
  return (
    <>
      <path d={FACE} strokeWidth={1.2} />
      <path d="M-26 -10 Q-18 -20 -7 -17 Q-11 -7 -26 -10 Z M7 -17 Q18 -20 26 -10 Q11 -7 7 -17 Z" />
      <path d="M-29 -18 Q-18 -26 -6 -31 M6 -31 Q18 -26 29 -18" strokeWidth={0.7} />
      <path d="M-3 -16 Q-5 2 -7 6 Q0 10 7 6 Q5 2 3 -16" strokeWidth={0.7} />
      <path d="M-18 35 Q-15 15 0 15 Q15 15 18 35 Q0 23 -18 35 Z" />
      <path d="M-4 -35 V-28 M0 -36 V-28 M4 -35 V-28" strokeWidth={0.5} />
      <path d="M-20 -3 Q-23 4 -20 7 Q-17 4 -20 -3 Z" strokeWidth={0.6} />
      <path d={HATCH} strokeWidth={0.4} />
    </>
  );
}

/** Philosophy · the masks of comedy and tragedy. On hover they lean apart. */
export function Masks({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round">
      {/* ribbons */}
      <path d="M44 62 C24 50 22 78 34 88 C46 98 26 112 22 124 M47 70 C34 66 32 82 42 90 C52 99 36 116 34 130" strokeWidth={0.7} />
      <path d="M200 108 C222 100 222 124 210 134 C198 144 216 158 220 170 M196 116 C210 112 212 126 202 134 C192 142 206 162 208 176" strokeWidth={0.7} />

      <g className="part masks-comedy">
        <g transform="translate(82 100) rotate(-10) scale(1.1)">
          <Comedy />
        </g>
      </g>
      <g className="part masks-tragedy">
        <g transform="translate(160 146) rotate(10) scale(1.1)">
          <Tragedy />
        </g>
      </g>
    </svg>
  );
}
