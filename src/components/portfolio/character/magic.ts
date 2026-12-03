import type { Ritu } from "@/lib/season";
import { burst } from "../cardBurst";

/**
 * What the character does to a card: a stream of sparks from its wand that
 * enchants the card, or a repair that shakes the card and stamps it "Fixed".
 * Returns a function that undoes everything, for when the act is interrupted.
 */
export function workOnCard(
  kind: "magic" | "fix",
  card: HTMLElement,
  from: { x: number; y: number },
  ritu: Ritu,
) {
  const timers: number[] = [];
  const added: HTMLElement[] = [];
  const later = (ms: number, run: () => void) => timers.push(window.setTimeout(run, ms));
  const add = (className: string, x: number, y: number) => {
    const node = document.createElement("div");
    node.className = className;
    node.setAttribute("aria-hidden", "true");
    node.style.left = `${x}px`;
    node.style.top = `${y}px`;
    document.body.appendChild(node);
    added.push(node);
    return node;
  };
  const centre = () => {
    const box = card.getBoundingClientRect();
    return { x: box.left + box.width / 2, y: box.top + box.height / 2, box };
  };

  if (kind === "magic") {
    const to = centre();
    for (let i = 0; i < 9; i++) {
      const spark = add("spell-spark", from.x, from.y);
      spark.style.setProperty("--dx", `${to.x - from.x + (Math.random() - 0.5) * 60}px`);
      spark.style.setProperty("--dy", `${to.y - from.y + (Math.random() - 0.5) * 60}px`);
      spark.style.animationDelay = `${i * 55}ms`;
    }
    later(750, () => {
      const now = centre();
      card.classList.add("is-enchanted", "is-touched");
      burst(ritu, now.x, now.y);
    });
    later(2500, () => card.classList.remove("is-enchanted", "is-touched"));
    later(2600, () => added.forEach((node) => node.remove()));
  } else {
    later(150, () => card.classList.add("is-fixing"));
    later(2100, () => {
      card.classList.remove("is-fixing");
      card.classList.add("is-touched");
      const { box } = centre();
      add("card-stamp", box.right - 12, box.top + 6).textContent = "✓ Fixed";
      burst(ritu, box.right - 50, box.top + 20);
    });
    later(3500, () => {
      card.classList.remove("is-touched");
      added.forEach((node) => node.remove());
    });
  }

  return () => {
    timers.forEach((timer) => window.clearTimeout(timer));
    added.forEach((node) => node.remove());
    card.classList.remove("is-enchanted", "is-fixing", "is-touched");
  };
}
