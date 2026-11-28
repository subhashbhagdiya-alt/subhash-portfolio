import { useEffect, useRef, useState } from "react";
import type { Season } from "@/lib/season";

const TEXTY = "h1,h2,h3,p,a,button,li,dl,dialog,input";

export function Mascot({ reduced, season }: { reduced: boolean; season: Season }) {
  const [visible, setVisible] = useState(true);
  const wrap = useRef<HTMLDivElement>(null);
  const bot = useRef<HTMLDivElement>(null);
  const pupils = useRef<SVGGElement>(null);

  useEffect(() => { if (localStorage.getItem("mascot") === "off") setVisible(false); }, []);
  const toggle = () => { const v = !visible; setVisible(v); localStorage.setItem("mascot", v ? "on" : "off"); };

  useEffect(() => {
    if (!visible) return;
    const el = wrap.current, b = bot.current;
    if (!el || !b) return;
    let raf = 0, x = 24, y = window.innerHeight * 0.6, tx = 24, face = 1, nextWalk = performance.now() + 4000, lastCheck = 0, mx = -999, my = -999, hopUntil = 0;
    const size = () => (window.innerWidth < 640 ? 64 : 96);
    const gutterX = (right: boolean) => right ? window.innerWidth - size() - 16 - Math.random() * 24 : 16 + Math.random() * 24;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX; my = e.clientY;
      if (Math.hypot(mx - (x + size() / 2), my - (y + size() / 2)) < 140) hopUntil = performance.now() + 600;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });

    const tick = (now: number) => {
      const s = size(), vh = window.innerHeight;
      const max = Math.max(1, document.documentElement.scrollHeight - vh);
      const p = window.scrollY / max;
      if (!reduced) {
        if (now > nextWalk) { tx = gutterX(x < window.innerWidth / 2); nextWalk = now + 9000 + Math.random() * 7000; }
        const dx = tx - x, step = Math.sign(dx) * Math.min(Math.abs(dx), 1.6);
        x += step; if (step) face = step > 0 ? 1 : -1;
        const ty = vh * (0.3 + 0.5 * p) + Math.sin(p * Math.PI * 6) * 30;
        y += (Math.min(vh - s - 20, ty) - y) * 0.06;
        b.classList.toggle("walking", Math.abs(dx) > 1);
        b.classList.toggle("hop", now < hopUntil);
      } else { x = 16; y = vh - s - 90; }
      el.style.transform = `translate3d(${x}px,${y}px,0)`;
      b.style.setProperty("--face", String(face));
      el.style.width = el.style.height = `${s}px`;
      // eyes follow pointer
      const cx = x + s / 2, cy = y + s * 0.4, ang = Math.atan2(my - cy, mx - cx), d = mx < -900 ? 0 : 2.2;
      pupils.current?.setAttribute("transform", `translate(${(Math.cos(ang) * d * face).toFixed(2)} ${(Math.sin(ang) * d).toFixed(2)})`);
      // avoid obscuring content: fade when over text/controls
      if (now - lastCheck > 250) {
        lastCheck = now;
        const hit = document.elementsFromPoint(cx, y + s / 2).some((n) => n !== el && !el.contains(n) && n.closest(TEXTY));
        el.style.opacity = hit ? "0.28" : "1";
      }
      if (!reduced) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const onScroll = () => { if (reduced) tick(performance.now()); };
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden && !reduced) raf = requestAnimationFrame(tick); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerdown", onMove);
      window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [visible, reduced]);

  return (
    <>
      {visible && (
        <div ref={wrap} aria-hidden="true" data-testid="mascot" className="pointer-events-none fixed left-0 top-0 z-20 transition-opacity duration-500">
          <div ref={bot} className="mascot size-full">
            <svg viewBox="0 0 100 110" className="size-full overflow-visible drop-shadow-[0_10px_20px_oklch(0_0_0/0.5)]">
              <defs>
                <linearGradient id="mb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="oklch(0.92 0.02 250)" /><stop offset="1" stopColor="oklch(0.66 0.04 260)" /></linearGradient>
                <linearGradient id="mn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--primary)" /><stop offset="1" stopColor="var(--accent)" /></linearGradient>
                <radialGradient id="mv"><stop offset="0" stopColor="oklch(0.25 0.05 265)" /><stop offset="1" stopColor="oklch(0.12 0.03 265)" /></radialGradient>
              </defs>
              <ellipse cx="50" cy="106" rx="22" ry="3" fill="oklch(0 0 0 / .35)" className="m-shadow" />
              <g className="m-legs"><rect className="m-leg-l" x="36" y="86" width="9" height="16" rx="4" fill="url(#mb)" /><rect className="m-leg-r" x="55" y="86" width="9" height="16" rx="4" fill="url(#mb)" /></g>
              <g className="m-body">
                <rect x="28" y="56" width="44" height="34" rx="14" fill="url(#mb)" />
                <rect x="40" y="66" width="20" height="10" rx="5" fill="url(#mv)" /><circle cx="50" cy="71" r="2.5" fill="url(#mn)" className="m-core" />
                <rect className="m-arm-l" x="18" y="60" width="9" height="22" rx="4.5" fill="url(#mb)" />
                <rect className="m-arm-r" x="73" y="60" width="9" height="22" rx="4.5" fill="url(#mb)" />
                {season === "winter" && <path d="M30 58q20 8 40 0v6q-20 8-40 0z M58 62l6 16h-6l-3-14z" fill="oklch(0.65 0.2 20)" />}
                <g className="m-head">
                  <line x1="50" y1="14" x2="50" y2="6" stroke="oklch(0.75 0.03 255)" strokeWidth="2.5" />
                  <circle cx="50" cy="5" r="4" fill="url(#mn)" className="m-antenna" />
                  <rect x="22" y="14" width="56" height="44" rx="20" fill="url(#mb)" />
                  <rect x="29" y="22" width="42" height="28" rx="13" fill="url(#mv)" />
                  <g className="m-eyes"><g ref={pupils}>
                    <ellipse cx="41" cy="36" rx="4.5" ry="5.5" fill="var(--primary)" /><ellipse cx="59" cy="36" rx="4.5" ry="5.5" fill="var(--primary)" />
                    <circle cx="42.5" cy="34" r="1.4" fill="white" /><circle cx="60.5" cy="34" r="1.4" fill="white" />
                  </g></g>
                  <path d="M45 44q5 3 10 0" stroke="var(--primary)" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                  {season === "summer" && <g><rect x="31" y="30" width="16" height="10" rx="4" fill="oklch(0.15 0.02 265 / .92)" /><rect x="53" y="30" width="16" height="10" rx="4" fill="oklch(0.15 0.02 265 / .92)" /><line x1="47" y1="34" x2="53" y2="34" stroke="oklch(0.15 0.02 265)" strokeWidth="2" /></g>}
                </g>
                {season === "rain" && <g className="m-umbrella"><line x1="82" y1="72" x2="82" y2="2" stroke="oklch(0.7 0.03 255)" strokeWidth="2" /><path d="M52 6q30-22 60 0q-7-4-15 0q-7-4-15 0q-7-4-15 0q-8-4-15 0z" fill="url(#mn)" opacity=".9" /></g>}
              </g>
            </svg>
          </div>
        </div>
      )}
      <button onClick={toggle} aria-pressed={visible} className="glass fixed bottom-5 left-5 z-30 rounded-full px-4 py-2.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">
        <span aria-hidden="true">🤖 </span>{visible ? "Hide buddy" : "Show buddy"}
      </button>
    </>
  );
}