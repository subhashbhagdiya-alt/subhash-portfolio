import { useEffect, useRef } from "react";
import { rituInfo, type FourSeason, type Ritu } from "@/lib/season";
import type { Mood } from "./calendar/festivals";
import { createRituEffect } from "./season/ritu";
import { Scenery } from "./season/Scenery";

type Props = { ritu: Ritu; season: FourSeason; reduced: boolean; mood?: Mood };

export function SeasonBackground({ ritu, season, reduced, mood }: Props) {
  const backRef = useRef<HTMLCanvasElement>(null);
  const frontRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const backCanvas = backRef.current;
    const frontCanvas = frontRef.current;
    const back = backCanvas?.getContext("2d");
    const front = frontCanvas?.getContext("2d") ?? null;
    if (!backCanvas || !frontCanvas || !back) return;

    let width = 0;
    let height = 0;
    let effect = createRituEffect(ritu, 1, 1, true, mood, season);
    let raf = 0;
    let last = performance.now();
    let wind = 0;
    let push = 0;
    let scrolled = window.scrollY;
    // Phones get a lower resolution, fewer particles and about 30 frames per second.
    const small = window.innerWidth < 640;
    const minFrame = small ? 30 : 0;
    const dpr = Math.min(window.devicePixelRatio || 1, small ? 1 : 1.5);

    const resize = () => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      // Mobile address bars change the height slightly while scrolling.
      const rebuild = nextWidth !== width || Math.abs(nextHeight - height) > 120;
      width = nextWidth;
      height = nextHeight;
      for (const [canvas, ctx] of [
        [backCanvas, back],
        [frontCanvas, front],
      ] as const) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      if (rebuild) effect = createRituEffect(ritu, width, height, small, mood, season);
    };

    const draw = (now: number) => {
      if (!reduced) raf = requestAnimationFrame(draw);
      if (now - last < minFrame) return;
      const dt = reduced ? 0 : Math.min(3, (now - last) / 16.67);
      last = now;
      wind += (push - wind) * 0.04;
      push *= 0.96;
      back.clearRect(0, 0, width, height);
      front?.clearRect(0, 0, width, height);
      effect({ back, front: reduced ? null : front, width, height, dt, now, wind });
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
    // Moving the pointer or scrolling stirs up a little wind.
    const onPointer = (event: PointerEvent) => {
      push = Math.max(-1, Math.min(1, push + event.movementX / 250));
    };
    const onScroll = () => {
      push = Math.max(-1, Math.min(1, push + (window.scrollY - scrolled) / 900));
      scrolled = window.scrollY;
    };
    const onVisibility = () => (document.hidden ? cancelAnimationFrame(raf) : start());

    resize();
    start();
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    if (!reduced) {
      window.addEventListener("pointermove", onPointer, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [ritu, season, reduced, mood]);

  return (
    <>
      <div
        aria-hidden="true"
        data-testid="season-scene"
        data-scene={ritu}
        data-four={season}
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background"
      >
        <div className={`season-glow season-${rituInfo(ritu).base} ritu-${ritu}`} />
        <Scenery key={ritu} ritu={ritu} />
        <div className="vignette" />
        <canvas ref={backRef} className="absolute inset-0 h-full w-full" />
        <div className="grain" />
      </div>
      <canvas
        ref={frontRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 h-full w-full"
      />
    </>
  );
}
