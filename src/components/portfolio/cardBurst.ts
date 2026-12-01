import type { Ritu } from "@/lib/season";

const PIECES: Record<Ritu, number> = {
  vasant: 12,
  grishma: 12,
  varsha: 12,
  sharad: 10,
  hemant: 16,
  shishir: 16,
};

/** Throws ice, petals, sparks, drops or leaves out from a point on the screen. */
export function burst(ritu: Ritu, x: number, y: number) {
  if (document.querySelectorAll(".card-burst").length > 5) return;
  const root = document.createElement("div");
  root.className = "card-burst";
  root.dataset["burst"] = ritu;
  root.setAttribute("aria-hidden", "true");
  root.style.left = `${x}px`;
  root.style.top = `${y}px`;
  root.appendChild(document.createElement("b"));
  const count = PIECES[ritu];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement("i");
    const angle = (i / count) * Math.PI * 2 + Math.random() * 0.5;
    const reach = 45 + Math.random() * 65;
    piece.style.setProperty("--dx", `${Math.cos(angle) * reach}px`);
    piece.style.setProperty("--dy", `${Math.sin(angle) * reach + 14}px`);
    piece.style.setProperty("--turn", `${Math.round(Math.random() * 360 - 180)}deg`);
    piece.style.animationDelay = `${Math.random() * 90}ms`;
    root.appendChild(piece);
  }
  document.body.appendChild(root);
  window.setTimeout(() => root.remove(), 1100);
}
