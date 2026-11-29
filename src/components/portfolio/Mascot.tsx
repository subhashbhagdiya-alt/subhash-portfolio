import { useEffect, useRef, useState } from "react";
import type { Season } from "@/lib/season";

const TEXTY = "h1,h2,h3,p,a,button,li,dl,dialog,input";

export function Mascot({ reduced, season }: { reduced: boolean; season: Season }) {
  const [visible, setVisible] = useState(true);
  const wrap = useRef<HTMLDivElement>(null);
  const figure = useRef<HTMLDivElement>(null);
  const pupils = useRef<SVGGElement>(null);

  useEffect(() => {
    if (localStorage.getItem("mascot") === "off") setVisible(false);
  }, []);

  const toggle = () => {
    const next = !visible;
    setVisible(next);
    localStorage.setItem("mascot", next ? "on" : "off");
  };

  useEffect(() => {
    if (!visible) return;
    const el = wrap.current, body = figure.current;
    if (!el || !body) return;
    let raf = 0, x = 20, y = window.innerHeight * 0.6, targetX = 20;
    let face = 1, nextWalk = performance.now() + 4500, lastCheck = 0;
    let mx = -999, my = -999, waveUntil = 0;
    const size = () => window.innerWidth < 640 ? 76 : 108;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX; my = e.clientY;
      if (Math.hypot(mx - (x + size() / 2), my - (y + size() / 2)) < 135) waveUntil = performance.now() + 900;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });

    const tick = (now: number) => {
      const s = size(), vh = window.innerHeight;
      const max = Math.max(1, document.documentElement.scrollHeight - vh);
      const progress = window.scrollY / max;
      if (!reduced) {
        if (now > nextWalk) {
          targetX = x < window.innerWidth / 2 ? window.innerWidth - s - 20 : 20;
          nextWalk = now + 9500 + Math.random() * 4500;
        }
        const dx = targetX - x, step = Math.sign(dx) * Math.min(Math.abs(dx), 1.45);
        x += step;
        if (step) face = step > 0 ? 1 : -1;
        const targetY = Math.min(vh - s - 18, vh * (0.28 + 0.5 * progress));
        y += (targetY - y) * 0.055;
        body.classList.toggle("walking", Math.abs(dx) > 1);
        body.classList.toggle("wave", now < waveUntil);
      } else {
        x = 14; y = vh - s - 82;
      }
      el.style.transform = `translate3d(${x}px,${y}px,0)`;
      body.style.setProperty("--face", String(face));
      el.style.width = el.style.height = `${s}px`;
      const cx = x + s / 2, cy = y + s * 0.3;
      const angle = Math.atan2(my - cy, mx - cx);
      pupils.current?.setAttribute("transform", `translate(${(Math.cos(angle) * 1.5 * face).toFixed(2)} ${(Math.sin(angle) * 1.5).toFixed(2)})`);
      if (now - lastCheck > 250) {
        lastCheck = now;
        const hit = document.elementsFromPoint(cx, y + s / 2).some((n) => n !== el && !el.contains(n) && n.closest(TEXTY));
        el.style.opacity = hit ? "0.25" : "1";
      }
      if (!reduced) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const onScroll = () => { if (reduced) tick(performance.now()); };
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduced) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [visible, reduced]);

  return (
    <>
      {visible && (
        <div ref={wrap} aria-hidden="true" data-testid="mascot" className="pointer-events-none fixed left-0 top-0 z-20 transition-opacity duration-500">
          <div ref={figure} className="human-buddy size-full">
            <svg viewBox="0 0 120 140" className="size-full overflow-visible drop-shadow-[0_12px_18px_oklch(0_0_0/0.45)]">
              <defs>
                <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f6c69f"/><stop offset="1" stopColor="#bd7959"/></linearGradient>
                <linearGradient id="hoodie" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#55d8e9"/><stop offset=".55" stopColor="#347da9"/><stop offset="1" stopColor="#203b68"/></linearGradient>
                <linearGradient id="pants" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#33496f"/><stop offset="1" stopColor="#17243e"/></linearGradient>
                <radialGradient id="faceShade" cx=".35" cy=".25" r=".8"><stop stopColor="#ffe0bd"/><stop offset="1" stopColor="#c27e5e"/></radialGradient>
              </defs>
              <ellipse cx="60" cy="133" rx="25" ry="4" fill="black" opacity=".28"/>
              <g className="m-legs">
                <path className="m-leg-l" d="M43 91h15l-3 29-5 8H38l5-9z" fill="url(#pants)"/>
                <path className="m-leg-r" d="M62 91h15l3 28 7 8H68l-5-8z" fill="url(#pants)"/>
                <path d="M38 125h13q5 0 7 5v3H34q-2-4 4-8zm30 0h12l10 6q2 3-2 4H66q-2-5 2-10z" fill="#e9edf5"/>
                <path d="M37 131h20m12 0h21" stroke="#6a7d9b" strokeWidth="2" strokeLinecap="round"/>
              </g>
              <g className="m-body">
                <path d="M39 54q21-12 42 0l9 39q-29 12-60 0z" fill="url(#hoodie)"/>
                <path d="M49 55q11 13 22 0l-3 16H52z" fill="#d5f7fa" opacity=".7"/>
                <path d="M48 66q12 9 24 0" fill="none" stroke="#163d62" strokeWidth="2" opacity=".7"/>
                <path d="M42 62 31 88q-2 6 4 8 5 1 7-5l9-18m27-11 12 26q3 6-3 9-5 2-8-4L68 74" fill="url(#hoodie)" stroke="#254e78" strokeWidth="2"/>
                <path d="M52 75v13m16-13v13" stroke="#a8eff2" strokeWidth="2" strokeLinecap="round" opacity=".55"/>
                <path d="M55 78h10v13H55z" rx="3" fill="#193b60" opacity=".65"/>
                {season === "winter" && <path d="M38 55q22 12 44 0l-2 9q-20 12-40 0z" fill="#e66e62"/ >}
                {season === "rain" && <path d="M32 48q28-18 56 0l-4 5q-24-12-48 0z" fill="#f2c45b"/>}
              </g>
              <g className="m-head">
                <path d="M37 32 30 18l14 6L48 7l9 13 9-15 4 16 14-9-4 18 8 8-13 2H40z" fill="#25202a"/>
                <path d="M42 27q1-16 19-16 18 0 20 17l-3 19q-4 17-19 17T41 47z" fill="url(#faceShade)"/>
                <path d="M39 29q-4-19 18-23 21-3 29 17l-8-3-5 12-6-9-8 9-3-9-8 9-4-7z" fill="#211d26"/>
                <path d="M47 34q5-3 9 0m10 0q5-3 9 0" stroke="#53382e" strokeWidth="2" strokeLinecap="round" fill="none"/>
                <g ref={pupils}>
                  <path d="M44 37q7-8 15 0-1 10-7.5 10T44 37zm18 0q7-8 15 0-1 10-7.5 10T62 37z" fill="#fff"/>
                  <ellipse cx="52" cy="40" rx="3.6" ry="5.2" fill="#36b8d5"/><ellipse cx="70" cy="40" rx="3.6" ry="5.2" fill="#36b8d5"/>
                  <ellipse cx="52" cy="41" rx="2" ry="3.3" fill="#172b4d"/><ellipse cx="70" cy="41" rx="2" ry="3.3" fill="#172b4d"/>
                  <circle cx="53.2" cy="37.8" r="1.5" fill="white"/><circle cx="71.2" cy="37.8" r="1.5" fill="white"/>
                  <path d="M43 35q8-7 17 0m1 0q9-7 17 0" fill="none" stroke="#211d26" strokeWidth="2.8" strokeLinecap="round"/>
                </g>
                <path d="M61 40l-2 7 4 1" fill="none" stroke="#a96d55" strokeWidth="1.4" strokeLinecap="round"/>
                <path d="M55 53q6 5 12 0" fill="none" stroke="#8e4c4b" strokeWidth="1.8" strokeLinecap="round"/>
                <path d="M42 25q8-15 22-12 11 0 17 10-12-5-22-3-8 5-17 5z" fill="#191820"/>
              </g>
              {season === "summer" && <g><path d="M35 27q25-18 50 0l-3 4q-22-12-44 0z" fill="#f0bd50"/><path d="M32 29h56" stroke="#d99c35" strokeWidth="3" strokeLinecap="round"/></g>}
            </svg>
          </div>
        </div>
      )}
      <button onClick={toggle} aria-pressed={visible} className="glass fixed bottom-5 left-5 z-30 rounded-full px-4 py-2.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">
        <span aria-hidden="true">🧑 </span>{visible ? "Hide buddy" : "Show buddy"}
      </button>
    </>
  );
}
