/**
 * Line-drawn moth with asymmetric wings (§10.7): the left pair is organic,
 * the right pair geometric. Hovering the logo link flaps each side once, out of step.
 */
export function MothLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* body + antennae */}
      <path d="M32 18v32" />
      <path d="M32 18c-1-5-4-8-7-10M32 18c1-5 4-8 7-10" />
      {/* left: organic */}
      <g className="moth-wing-l">
        <path d="M32 22C24 8 6 10 7 24c1 9 13 10 25 6" />
        <path d="M32 30c-10 4-19 12-14 20 5 6 12-2 14-12" />
        <circle cx="18" cy="21" r="3.2" />
        <path d="M12 27c4 1 9 0 14-3" />
      </g>
      {/* right: geometric */}
      <g className="moth-wing-r">
        <path d="M32 22L57 13l-3 17H32" />
        <path d="M32 30l18 8-8 13-10-13" />
        <path d="M32 22l12 8M44 30l13-17M44 30l10 0" />
        <path d="M32 30l10 14" />
      </g>
    </svg>
  );
}
