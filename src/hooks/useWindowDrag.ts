import { useEffect, useRef, useState, type PointerEvent } from "react";

type Offset = { x: number; y: number };
const origin = { x: 0, y: 0 };

// Keep the title bar reachable even when a large window is pushed to one side.
export function useWindowDrag(maximized: boolean) {
  const [position, setPosition] = useState(origin);
  const anchor = useRef<(Offset & { pointer: number }) | null>(null);
  useEffect(() => {
    const reset = () => {
      anchor.current = null;
      setPosition(origin);
    };
    window.addEventListener("resize", reset);
    return () => window.removeEventListener("resize", reset);
  }, []);
  const handle = {
    onPointerDown(e: PointerEvent<HTMLDivElement>) {
      if (
        maximized ||
        !e.isPrimary ||
        e.button !== 0 ||
        (e.target as Element).closest("button")
      )
        return;
      e.currentTarget.setPointerCapture(e.pointerId);
      anchor.current = {
        x: e.clientX - position.x,
        y: e.clientY - position.y,
        pointer: e.pointerId,
      };
    },
    onPointerMove(e: PointerEvent<HTMLDivElement>) {
      const start = anchor.current;
      if (!start || start.pointer !== e.pointerId || maximized) return;
      const panel = e.currentTarget.parentElement!;
      const area = panel.parentElement!;
      const x = Math.min(
        area.clientWidth - 160,
        Math.max(
          160 - panel.offsetWidth,
          e.clientX - start.x + panel.offsetLeft,
        ),
      );
      const y = Math.min(
        area.clientHeight - 70,
        Math.max(0, e.clientY - start.y + panel.offsetTop),
      );
      setPosition({ x: x - panel.offsetLeft, y: y - panel.offsetTop });
    },
    onLostPointerCapture() {
      anchor.current = null;
    },
  };
  return {
    handle,
    reset: () => setPosition(origin),
    style: {
      translate: maximized ? "none" : position.x + "px " + position.y + "px",
    },
  };
}
