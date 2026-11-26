/** Static stand-in until the motif illustrations land (M3.5): a compass construction. */
export function PlaceholderIllustration({ className = "" }: { className?: string }) {
  const r = 60;
  const cx = 120;
  const cy = 120;
  const petals = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i;
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  });
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" stroke="currentColor" strokeWidth={0.8} aria-hidden="true">
      <circle cx={cx} cy={cy} r={r * 2} strokeDasharray="2 4" />
      <circle cx={cx} cy={cy} r={r} />
      {petals.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={r} />
      ))}
      <polygon points={petals.map((p) => `${p.x},${p.y}`).join(" ")} strokeWidth={1.2} />
      <line x1={cx - r * 2} y1={cy} x2={cx + r * 2} y2={cy} strokeDasharray="1 3" />
      <circle cx={cx} cy={cy} r={2} fill="currentColor" />
    </svg>
  );
}
