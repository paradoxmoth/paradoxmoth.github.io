import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import type { Topic } from "../data/schema";
import { resolveIllustration } from "./registry";
import "./illustrations.css";

const SHAPES = "path, circle, ellipse, line, polyline, polygon, rect";

export type Lean = "pro" | "con" | null;

interface Props {
  topic: Topic;
  /** Which side card is hovered; illustrations that care (the scales) lean toward it. */
  lean?: Lean;
  className?: string;
}

/**
 * Hosts a topic's motif illustration and drives its motion:
 * - strokes draw in once the figure scrolls into view
 * - mouse hover (or a tap on touch screens) sets data-active for the small movements
 * - prefers-reduced-motion is handled in illustrations.css
 */
export function MotifFigure({ topic, lean = null, className = "" }: Props) {
  const Illustration = resolveIllustration(topic);
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [tapped, setTapped] = useState(false);

  // Give every stroke a normalised length and a staggered start, before first paint.
  useLayoutEffect(() => {
    const shapes = ref.current?.querySelectorAll<SVGGeometryElement>(SHAPES) ?? [];
    const stagger = Math.min(30, 1100 / Math.max(shapes.length, 1));
    shapes.forEach((el, i) => {
      if (el.closest("[data-nodraw]")) return;
      el.setAttribute("pathLength", "1");
      el.classList.add("draw");
      el.style.animationDelay = `${Math.round(i * stagger)}ms`;
    });
  }, [Illustration]);

  // Start drawing when at least a third of the figure is on screen.
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.33 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  const onPointer = (over: boolean) => (e: PointerEvent) => {
    if (e.pointerType !== "touch") setHovered(over);
  };
  // Touch screens have no hover: a tap toggles the movement instead.
  const onClick = () => {
    if (window.matchMedia("(hover: none)").matches) setTapped((t) => !t);
  };

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`illo ${className}`}
      data-visible={visible}
      data-active={hovered || tapped}
      data-lean={lean ?? ""}
      onPointerEnter={onPointer(true)}
      onPointerLeave={onPointer(false)}
      onClick={onClick}
    >
      <Illustration className="h-full w-full" active={hovered || tapped} />
    </div>
  );
}
