import { useEffect, useRef } from "react";
import { seasonStyle, type Season } from "@/lib/season";

type P = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  a: number;
  t: number;
};

const BASE_COUNT: Record<Season, number> = {
  rain: 140,
  winter: 120,
  summer: 55,
};

export function SeasonBackground({ season, reduced }: { season: Season; reduced: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const flash = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = performance.now();
    // Phones get a lower resolution, fewer particles and about 30 frames per second.
    const small = window.innerWidth < 640;
    const minFrame = small ? 30 : 0;
    const dpr = Math.min(window.devicePixelRatio || 1, small ? 1 : 1.5);
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // One pre-drawn glow is much cheaper than building a gradient per particle per frame.
    const glow = document.createElement("canvas");
    glow.width = glow.height = 64;
    const g = glow.getContext("2d");
    if (g) {
      const fill = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      fill.addColorStop(0, "rgba(255,214,120,1)");
      fill.addColorStop(1, "rgba(255,170,60,0)");
      g.fillStyle = fill;
      g.fillRect(0, 0, 64, 64);
    }

    const area = (w * h) / (1280 * 800);
    const count = Math.round(BASE_COUNT[style] * Math.min(1.4, Math.max(0.35, area)));
    const spawn = (initial: boolean): P => {
      const r = Math.random();
      const x = Math.random() * w;
      const anyY = Math.random() * h;
      if (style === "rain")
        return {
          x: Math.random() * (w + 200) - 100,
          y: initial ? anyY : -40,
          vx: -1.2,
          vy: 14 + r * 10,
          r: 10 + r * 18,
          a: 0.15 + r * 0.35,
          t: 0,
        };
      if (style === "winter") {
        const d = 0.4 + r * 1.6;
        return {
          x,
          y: initial ? anyY : -10,
          vx: 0,
          vy: 0.3 + d * 0.5,
          r: d * 1.6,
          a: 0.3 + r * 0.6,
          t: r * 100,
        };
      }
      return {
        x,
        y: initial ? anyY : h + 10,
        vx: 0,
        vy: -(0.15 + r * 0.4),
        r: 0.8 + r * 2.2,
        a: 0,
        t: r * 100,
      };
    };
    const particles = Array.from({ length: count }, () => spawn(true));
    const ripples: { x: number; y: number; t: number }[] = [];
    let nextFlash = performance.now() + 15000 + Math.random() * 20000;

    const draw = (now: number) => {
      if (!reduced) raf = requestAnimationFrame(draw);
      if (now - last < minFrame) return;
      const dt = reduced ? 0 : Math.min(3, (now - last) / 16.67);
      last = now;
      ctx.clearRect(0, 0, w, h);
      if (season === "rain") {
        ctx.lineCap = "round";
        ctx.lineWidth = 1;
        for (const p of particles) {
          ctx.strokeStyle = `rgba(170,210,255,${p.a})`;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * 1.5, p.y + p.r);
          ctx.stroke();
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.y > h - 10) {
            if (Math.random() < 0.08 && ripples.length < 30)
              ripples.push({ x: p.x, y: h - 20 - Math.random() * 60, t: 0 });
            Object.assign(p, spawn(false));
          }
        }
        for (let i = ripples.length - 1; i >= 0; i--) {
          const ripple = ripples[i]!;
          ripple.t += 0.02 * dt;
          if (ripple.t >= 1) {
            ripples.splice(i, 1);
            continue;
          }
          ctx.strokeStyle = `rgba(150,200,255,${0.35 * (1 - ripple.t)})`;
          ctx.beginPath();
          ctx.ellipse(ripple.x, ripple.y, ripple.t * 26, ripple.t * 6, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        if (!reduced && now > nextFlash && flash.current) {
          flash.current.animate?.(
            [
              { opacity: 0 },
              { opacity: 0.12 },
              { opacity: 0.02 },
              { opacity: 0.08 },
              { opacity: 0 },
            ],
            { duration: 900 },
          );
          nextFlash = now + 20000 + Math.random() * 25000;
        }
      } else if (season === "winter") {
        ctx.fillStyle = "#fff";
        for (const p of particles) {
          p.t += 0.01 * dt;
          ctx.globalAlpha = p.a;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          p.y += p.vy * dt;
          p.x += Math.sin(p.t) * 0.4 * dt;
          if (p.y > h + 10) Object.assign(p, spawn(false));
        }
        ctx.globalAlpha = 1;
      } else {
        for (const p of particles) {
          p.t += 0.02 * dt;
          ctx.globalAlpha = Math.max(0, (0.4 + Math.sin(p.t * 1.7) * 0.4) * 0.9);
          ctx.drawImage(glow, p.x - p.r * 5, p.y - p.r * 5, p.r * 10, p.r * 10);
          p.y += p.vy * dt;
          p.x += Math.sin(p.t) * 0.3 * dt;
          if (p.y < -20) Object.assign(p, spawn(false));
        }
        ctx.globalAlpha = 1;
      }
    };

    const start = () => {
      cancelAnimationFrame(raf);
      last = performance.now() - 40;
      raf = requestAnimationFrame(draw);
    };
    const onResize = () => {
      resize();
      if (reduced) start();
    };
    const onVisibility = () => (document.hidden ? cancelAnimationFrame(raf) : start());
    start();
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [season, reduced]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background"
    >
      <div className={`season-glow season-${style}`} />
      <div className={`scenery scenery-${style}`} />
      {style === "summer" && <div className="heat-shimmer" />}
      {style === "rain" && <div className="rain-floor" />}
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
      <div ref={flash} className="absolute inset-0 bg-[oklch(0.9_0.05_250)] opacity-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,var(--background)_100%)] opacity-70" />
    </div>
  );
}
