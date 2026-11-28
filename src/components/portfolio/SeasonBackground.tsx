import { useEffect, useRef } from "react";
import type { Season } from "@/lib/season";

type P = { x: number; y: number; vx: number; vy: number; r: number; a: number; t: number };

export function SeasonBackground({ season, reduced }: { season: Season; reduced: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const flash = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let w = 0, h = 0, raf = 0, last = performance.now();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      w = window.innerWidth; h = window.innerHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);
    const area = (w * h) / (1280 * 800);
    const count = Math.round((season === "rain" ? 140 : season === "winter" ? 120 : 60) * Math.min(1.4, Math.max(0.4, area)));
    const ps: P[] = [];
    const spawn = (initial: boolean): P => {
      const r = Math.random();
      if (season === "rain") return { x: Math.random() * (w + 200) - 100, y: initial ? Math.random() * h : -40, vx: -1.2, vy: 14 + r * 10, r: 10 + r * 18, a: 0.15 + r * 0.35, t: 0 };
      if (season === "winter") { const d = 0.4 + r * 1.6; return { x: Math.random() * w, y: initial ? Math.random() * h : -10, vx: 0, vy: 0.3 + d * 0.5, r: d * 1.6, a: 0.3 + r * 0.6, t: Math.random() * 100 }; }
      return { x: Math.random() * w, y: initial ? Math.random() * h : h + 10, vx: 0, vy: -(0.15 + r * 0.4), r: 0.8 + r * 2.2, a: 0, t: Math.random() * 100 };
    };
    for (let i = 0; i < count; i++) ps.push(spawn(true));
    const ripples: { x: number; y: number; t: number }[] = [];
    let nextFlash = performance.now() + 15000 + Math.random() * 20000;

    const draw = (now: number) => {
      const dt = Math.min(3, (now - last) / 16.67); last = now;
      ctx.clearRect(0, 0, w, h);
      if (season === "rain") {
        ctx.lineCap = "round";
        for (const p of ps) {
          ctx.strokeStyle = `rgba(170,200,255,${p.a})`; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + p.vx * 1.5, p.y + p.r); ctx.stroke();
          if (!reduced) { p.x += p.vx * dt; p.y += p.vy * dt; }
          if (p.y > h - 10) { if (Math.random() < 0.08 && ripples.length < 30) ripples.push({ x: p.x, y: h - 20 - Math.random() * 60, t: 0 }); Object.assign(p, spawn(false)); }
        }
        for (let i = ripples.length - 1; i >= 0; i--) {
          const rp = ripples[i]!; rp.t += 0.02 * dt;
          ctx.strokeStyle = `rgba(150,190,255,${0.35 * (1 - rp.t)})`;
          ctx.beginPath(); ctx.ellipse(rp.x, rp.y, rp.t * 26, rp.t * 6, 0, 0, Math.PI * 2); ctx.stroke();
          if (rp.t >= 1) ripples.splice(i, 1);
        }
        if (!reduced && now > nextFlash && flash.current) {
          flash.current.animate([{ opacity: 0 }, { opacity: 0.18 }, { opacity: 0.02 }, { opacity: 0.12 }, { opacity: 0 }], { duration: 900 });
          nextFlash = now + 20000 + Math.random() * 25000;
        }
      } else if (season === "winter") {
        ctx.fillStyle = "#fff";
        for (const p of ps) {
          p.t += 0.01 * dt;
          ctx.globalAlpha = p.a; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
          if (!reduced) { p.y += p.vy * dt; p.x += Math.sin(p.t) * 0.4 * dt; }
          if (p.y > h + 10) Object.assign(p, spawn(false));
        }
        ctx.globalAlpha = 1;
      } else {
        for (const p of ps) {
          p.t += 0.02 * dt;
          const a = (0.4 + Math.sin(p.t * 1.7) * 0.4) * 0.9;
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
          g.addColorStop(0, `rgba(255,214,120,${a})`); g.addColorStop(1, "rgba(255,170,60,0)");
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 5, 0, Math.PI * 2); ctx.fill();
          if (!reduced) { p.y += p.vy * dt; p.x += Math.sin(p.t) * 0.3 * dt; }
          if (p.y < -20) Object.assign(p, spawn(false));
        }
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden && !reduced) { last = performance.now(); raf = requestAnimationFrame(draw); } };
    document.addEventListener("visibilitychange", onVis);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); document.removeEventListener("visibilitychange", onVis); };
  }, [season, reduced]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      <div className={`season-glow season-${season}`} />
      {season === "summer" && <div className="heat-shimmer" />}
      {season === "rain" && <div className="rain-floor" />}
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
      <div ref={flash} className="absolute inset-0 bg-[oklch(0.9_0.05_250)] opacity-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,var(--background)_100%)] opacity-70" />
    </div>
  );
}