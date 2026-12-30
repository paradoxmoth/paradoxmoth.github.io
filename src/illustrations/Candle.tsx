import { ticks } from "./geometry";
import type { IllustrationProps } from "./registry";

/** Philosophy · a lit candle in a chamberstick. On hover the flame wavers. */
export function Candle({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round">
      {/* glow */}
      <path d={ticks(120, 66, 42, 48, 36, 3, 38)} strokeWidth={0.45} />

      <g className="candle-flame">
        <path d="M120 34 C126 48 134 58 133 71 C132 81 127 87 120 87 C113 87 108 81 107 71 C106 59 116 50 120 34 Z" />
        <path d="M120 56 C124 64 127 69 126 76 C125 81 123 83 120 83 C117 83 115 81 114 76 C113 69 118 64 120 56 Z" strokeWidth={0.5} />
      </g>
      <path d="M120 98 C121 91 119 86 121 78" strokeWidth={1.3} />

      {/* candle with melted rim and drips */}
      <path d="M106 178 V101 Q107 96 113 98 Q120 101 127 97 Q134 95 134 102 V178" />
      <path d="M106 104 Q120 111 134 104" strokeWidth={0.5} />
      <path d="M111 107 V126 Q113 131 115 126 V109 M127 108 V117 Q129 121 131 117 V107" strokeWidth={0.7} />
      <path d="M129 126 V174 M126 132 V174 M131.5 124 V174" strokeWidth={0.35} />

      {/* socket and drip pan */}
      <path d="M102 178 H138 V183 H102 Z M105 183 L108 198 H132 L135 183" />
      <path d="M107 188 H133 M108 193 H132" strokeWidth={0.45} />
      <ellipse cx={120} cy={203} rx={58} ry={9} />
      <ellipse cx={120} cy={201} rx={44} ry={5} strokeWidth={0.5} />
      <path d="M62 203 Q66 217 92 219 H148 Q174 217 178 203" />
      <path d="M84 214 L90 218 M96 214.5 L101 218.5 M108 215 L112 219 M120 215 L124 219 M132 215 L136 219 M144 214 L148 218" strokeWidth={0.4} />

      {/* ring handle */}
      <path d="M177 207 C190 210 203 204 203 192 C203 181 188 178 183 188 C180 194 184 199 189 197" />
    </svg>
  );
}
