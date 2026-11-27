import { useEffect, useRef, useState } from "react";
import { fmt } from "./geometry";
import type { IllustrationProps } from "./registry";

type V3 = [number, number, number];

const PHI = (1 + Math.sqrt(5)) / 2;

// The 12 vertices of a regular icosahedron: cyclic permutations of (0, ±1, ±φ).
const VERTICES: V3[] = [];
for (const a of [-1, 1]) {
  for (const b of [-PHI, PHI]) {
    VERTICES.push([0, a, b], [a, b, 0], [b, 0, a]);
  }
}
// Its 30 edges join vertices exactly 2 apart.
const EDGES: [number, number][] = [];
for (let i = 0; i < 12; i++) {
  for (let j = i + 1; j < 12; j++) {
    const d = Math.hypot(...VERTICES[i].map((v, k) => v - VERTICES[j][k]));
    if (Math.abs(d - 2) < 1e-6) EDGES.push([i, j]);
  }
}

const SCALE = 46; // circumradius ≈ 1.902 × 46 ≈ 88
// Tilt about x by atan(1/φ) ≈ 31.7°: brings the vertex (0, 1, φ) to face the viewer,
// the classic view with a five-pointed star of edges inside a ten-sided outline.
const TILT = Math.atan(1 / PHI);

function project([x, y, z]: V3, spin: number): V3 {
  // spin about the vertical axis, then tilt about x; orthographic projection
  const x1 = x * Math.cos(spin) + z * Math.sin(spin);
  const z1 = -x * Math.sin(spin) + z * Math.cos(spin);
  const y2 = y * Math.cos(TILT) - z1 * Math.sin(TILT);
  const z2 = y * Math.sin(TILT) + z1 * Math.cos(TILT);
  return [120 + x1 * SCALE, 120 + y2 * SCALE, z2];
}

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Geometry · icosahedron in wireframe, hidden edges drawn fine.
 * On hover it starts turning slowly in 3D and glides to a stop when the pointer leaves.
 */
export function Icosahedron({ className, active = false }: IllustrationProps) {
  const [spin, setSpin] = useState(0);
  const velocity = useRef(0);

  useEffect(() => {
    if (reducedMotion()) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const target = active ? 0.55 : 0; // radians per second
      velocity.current += (target - velocity.current) * Math.min(1, dt * 2.2);
      if (active || Math.abs(velocity.current) > 0.003) {
        setSpin((s) => s + velocity.current * dt);
        raf = requestAnimationFrame(tick);
      } else {
        velocity.current = 0;
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  const pts = VERTICES.map((v) => project(v, spin));
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round">
      <circle cx={120} cy={120} r={96} strokeWidth={0.35} />
      <path d="M120 16 V28 M120 212 V224 M16 120 H28 M212 120 H224" strokeWidth={0.5} />
      {EDGES.map(([i, j]) => {
        const [a, b] = [pts[i], pts[j]];
        const back = a[2] + b[2] < 0;
        return (
          <line
            key={`${i}-${j}`}
            x1={fmt(a[0])}
            y1={fmt(a[1])}
            x2={fmt(b[0])}
            y2={fmt(b[1])}
            strokeWidth={back ? 0.35 : 1.1}
            opacity={back ? 0.7 : 1}
          />
        );
      })}
    </svg>
  );
}
