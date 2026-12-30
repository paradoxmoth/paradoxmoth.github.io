import type { IllustrationProps } from "./registry";

// Lines of "text" follow the curve of each page.
const LINES = Array.from({ length: 11 }, (_, i) => 88 + i * 8.5);
const LEFT = LINES.map((y, i) => `M44 ${y} Q78 ${y - 13} ${i % 4 === 3 ? 92 : 108} ${y - (i % 4 === 3 ? 5 : -1)}`).join(" ");
const RIGHT = LINES.slice(4).map((y, i) => `M132 ${y + 1} Q162 ${y - 13} ${i % 4 === 2 ? 176 : 196} ${y - (i % 4 === 2 ? 5 : 0)}`).join(" ");

/** Philosophy · an open book. On hover a leaf lifts and turns. */
export function Book({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round">
      {/* cover */}
      <path d="M28 82 V194 Q76 182 116 198 H124 Q164 182 212 194 V82" />
      <path d="M28 82 H34 M212 82 H206" />

      {/* page block */}
      <path d="M34 76 Q82 58 120 82 Q158 58 206 76 V186 Q158 170 120 192 Q82 170 34 186 Z" strokeWidth={1.2} />
      <path d="M120 82 V192" />
      <path d="M34 188.5 Q82 173 119 194.5 M206 188.5 Q158 173 121 194.5 M33 191 Q82 176 118 196.5 M207 191 Q158 176 122 196.5" strokeWidth={0.45} />
      <path d="M116 84 V188 M113 83 V186 M124 84 V188 M127 83 V186" strokeWidth={0.3} />

      <path d={LEFT} strokeWidth={0.5} />
      <path d={RIGHT} strokeWidth={0.5} />

      {/* a small engraved plate at the head of the right page: sun over hills */}
      <path d="M136 84 Q164 68 194 80 V108 Q164 98 136 114 Z" strokeWidth={0.7} />
      <path d="M137 108 Q148 92 158 100 Q172 84 193 101" strokeWidth={0.5} />
      <circle cx={178} cy={86} r={4} strokeWidth={0.5} />

      {/* the turning leaf, hinged at the spine */}
      <g className="book-leaf">
        <path d="M120 82 Q126 44 152 34 V142 Q126 152 120 192" strokeWidth={0.9} />
      </g>

      {/* ribbon */}
      <path d="M120 192 Q118 206 124 214 L120 222 M120 192 Q123 206 129 213 L124 214" strokeWidth={0.8} />
    </svg>
  );
}
