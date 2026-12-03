import { useEffect } from "react";
import type { Ritu } from "@/lib/season";
import { burst } from "./cardBurst";

/**
 * Touch and pointer response for every card (any element with the "cap" class).
 * The card remembers where it was touched, so its frost or glow follows the finger,
 * and it tilts toward a mouse like a collectible magic card.
 */
export function CardEffects({ ritu, reduced }: { ritu: Ritu; reduced: boolean }) {
  useEffect(() => {
    const timers = new Map<Element, number>();
    let tilted: HTMLElement | null = null;
    const cardAt = (event: Event) =>
      event.target instanceof Element ? event.target.closest<HTMLElement>(".cap") : null;

    const level = () => {
      tilted?.style.removeProperty("--rx");
      tilted?.style.removeProperty("--ry");
      tilted = null;
    };
    const place = (card: HTMLElement, x: number, y: number) => {
      const box = card.getBoundingClientRect();
      card.style.setProperty("--tx", `${Math.round(x - box.left)}px`);
      card.style.setProperty("--ty", `${Math.round(y - box.top)}px`);
      if (box.width)
        card.style.setProperty("--foil-x", `${Math.round(((x - box.left) / box.width) * 100)}%`);
      return box;
    };
    const onMove = (event: PointerEvent) => {
      const card = cardAt(event);
      if (tilted && tilted !== card) level();
      if (!card) return;
      const box = place(card, event.clientX, event.clientY);
      if (reduced || event.pointerType !== "mouse" || !box.width || !box.height) return;
      // Wide cards tilt less, so their text stays steady.
      const most = box.width > 520 ? 2.5 : 7;
      const across = (event.clientX - box.left) / box.width - 0.5;
      const down = (event.clientY - box.top) / box.height - 0.5;
      card.style.setProperty("--ry", `${(across * most).toFixed(2)}deg`);
      card.style.setProperty("--rx", `${(-down * most).toFixed(2)}deg`);
      tilted = card;
    };
    const onDown = (event: PointerEvent) => {
      const card = cardAt(event);
      if (!card) return;
      place(card, event.clientX, event.clientY);
      card.classList.add("is-touched");
      window.clearTimeout(timers.get(card));
      timers.set(
        card,
        window.setTimeout(() => card.classList.remove("is-touched"), 1100),
      );
    };
    // "click" fires for taps and the keyboard, but not when a finger is only scrolling.
    const onClick = (event: MouseEvent) => {
      const card = cardAt(event);
      if (!card || reduced) return;
      const box = card.getBoundingClientRect();
      const keyboard = event.detail === 0;
      burst(
        ritu,
        keyboard ? box.left + box.width / 2 : event.clientX,
        keyboard ? box.top + 40 : event.clientY,
      );
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("click", onClick, true);
    document.documentElement.addEventListener("pointerleave", level);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("click", onClick, true);
      document.documentElement.removeEventListener("pointerleave", level);
      level();
      timers.forEach((timer, card) => {
        window.clearTimeout(timer);
        card.classList.remove("is-touched");
      });
      document.querySelectorAll(".card-burst").forEach((node) => node.remove());
    };
  }, [ritu, reduced]);

  return null;
}
