import { useEffect, type RefObject } from "react";

const clamp = (value: number) => Math.max(-1, Math.min(1, value));

/**
 * Turns the character's head and eyes toward the pointer by setting the
 * --look-x / --look-y CSS variables (-1 to 1). Updates at most once per frame
 * and never re-renders React.
 */
export function useLook(ref: RefObject<HTMLElement | null>, enabled: boolean, onNear?: () => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    let frame = 0;
    let px = 0;
    let py = 0;
    const apply = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const dx = px - (box.left + box.width / 2);
      const dy = py - (box.top + box.height * 0.3);
      el.style.setProperty("--look-x", clamp(dx / 260).toFixed(2));
      el.style.setProperty("--look-y", clamp(dy / 260).toFixed(2));
      if (onNear && Math.hypot(dx, dy) < box.width) onNear();
    };
    const onPointer = (event: PointerEvent) => {
      px = event.clientX;
      py = event.clientY;
      frame ||= requestAnimationFrame(apply);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      el.style.removeProperty("--look-x");
      el.style.removeProperty("--look-y");
    };
  }, [ref, enabled, onNear]);
}
