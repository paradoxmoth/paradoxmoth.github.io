import type { IllustrationProps } from "./registry";

/** Philosophy · hourglass in a turned wooden frame. On hover it turns over. */
export function Hourglass({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round">
      <g className="part hourglass">
        {/* end plates with bun feet / finials */}
        <path d="M70 40 H170 V48 H70 Z M70 200 H170 V208 H70 Z" />
        <path d="M74 44 H166 M74 204 H166" strokeWidth={0.4} />
        <path d="M78 208 Q82 215 86 208 M154 208 Q158 215 162 208 M78 40 Q82 33 86 40 M154 40 Q158 33 162 40" />

        {/* turned posts */}
        <path d="M80 48 V200 M160 48 V200" />
        <ellipse cx={80} cy={124} rx={3.2} ry={7} />
        <ellipse cx={160} cy={124} rx={3.2} ry={7} />
        <path d="M76 56 H84 M76 192 H84 M156 56 H164 M156 192 H164" strokeWidth={0.7} />

        {/* glass */}
        <path d="M98 48 C98 96 116 110 118 124 C116 138 98 152 98 200" />
        <path d="M142 48 C142 96 124 110 122 124 C124 138 142 152 142 200" />
        <path d="M136 62 C135 84 130 98 125 108 M136 186 C135 168 131 156 127 146" strokeWidth={0.4} />

        {/* sand above */}
        <path d="M103 90 Q120 95 137 90" />
        <path d="M108 100 H132 M112 108 H128 M116 116 H124" strokeWidth={0.45} />
        {/* falling stream */}
        <path d="M120 124 V178" strokeWidth={0.5} strokeDasharray="0.5 3" data-nodraw />
        {/* pile below */}
        <path d="M103 200 Q120 168 137 200" />
        <path d="M110 194 H130 M114 188 H126" strokeWidth={0.45} />
      </g>
    </svg>
  );
}
