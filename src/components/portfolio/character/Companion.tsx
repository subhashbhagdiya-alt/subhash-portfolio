import { useCallback, useEffect, useRef, useState } from "react";
import { readSetting, writeSetting } from "@/lib/storage";
import type { Season } from "@/lib/season";
import { AnimeCharacter } from "./AnimeCharacter";
import { useLook } from "./useLook";

const READABLE = "h1,h2,h3,h4,p,a,button,summary,li,dl,dialog,input";

/** Small character that walks along the bottom of the screen as the visitor scrolls. */
export function Companion({ season, reduced }: { season: Season; reduced: boolean }) {
  const [visible, setVisible] = useState(true);
  const wrap = useRef<HTMLDivElement>(null);
  const waveTimer = useRef<number>(undefined);

  useEffect(() => {
    if (readSetting("mascot") === "off") setVisible(false);
  }, []);

  const wave = useCallback(() => {
    const el = wrap.current;
    if (!el || el.classList.contains("is-waving")) return;
    el.classList.add("is-waving");
    waveTimer.current = window.setTimeout(() => el.classList.remove("is-waving"), 1500);
  }, []);

  useLook(wrap, visible && !reduced, wave);

  useEffect(() => {
    const el = wrap.current;
    if (!visible || !el) return;
    let frame = 0;
    let settle = 0;
    let x: number | undefined;
    let last = 0;

    const target = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / max));
      const narrow = window.innerWidth < 640;
      const start = narrow ? 8 : 160;
      const end = window.innerWidth - el.offsetWidth - (narrow ? 8 : 100);
      return start + Math.max(0, end - start) * (reduced ? 0 : progress);
    };

    // Step aside while the hero character is on screen.
    const showWhenPastHero = () => {
      el.classList.toggle("is-away", window.scrollY < window.innerHeight * 0.6);
    };

    const fadeOverText = () => {
      if (typeof document.elementsFromPoint !== "function") return;
      const box = el.getBoundingClientRect();
      const covering = document
        .elementsFromPoint(box.left + box.width / 2, box.top + box.height / 2)
        .some((node) => !el.contains(node) && node.closest(READABLE));
      el.classList.toggle("is-faded", covering);
    };

    const step = (now = performance.now()) => {
      // Ease by elapsed time, so slow devices walk at the same speed.
      const elapsed = frame && last ? Math.min(100, now - last) : 16.7;
      last = now;
      const goal = target();
      x ??= goal;
      const distance = goal - x;
      const moving = !reduced && Math.abs(distance) > 0.6;
      x = moving ? x + distance * (1 - Math.pow(0.9, elapsed / 16.7)) : goal;
      el.style.setProperty("--x", `${x.toFixed(1)}px`);
      el.classList.toggle("is-walking", moving);
      if (moving) el.style.setProperty("--face", distance > 0 ? "1" : "-1");
      frame = moving ? requestAnimationFrame(step) : 0;
    };

    // The animation loop only runs while there is somewhere to walk.
    const onMove = () => {
      showWhenPastHero();
      el.classList.remove("is-faded");
      window.clearTimeout(settle);
      settle = window.setTimeout(fadeOverText, 450);
      frame ||= requestAnimationFrame(step);
    };

    showWhenPastHero();
    step();
    window.addEventListener("scroll", onMove, { passive: true });
    window.addEventListener("resize", onMove);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      window.clearTimeout(waveTimer.current);
      window.removeEventListener("scroll", onMove);
      window.removeEventListener("resize", onMove);
    };
  }, [visible, reduced]);

  const toggle = () => {
    setVisible(!visible);
    writeSetting("mascot", visible ? "off" : "on");
  };

  return (
    <>
      {visible && (
        <div ref={wrap} aria-hidden="true" data-testid="mascot" className="companion is-away">
          <AnimeCharacter season={season} />
        </div>
      )}
      <button
        type="button"
        onClick={toggle}
        aria-pressed={visible}
        className="glass fixed bottom-4 left-4 z-30 rounded-full px-4 py-2.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        {visible ? "Hide buddy" : "Show buddy"}
      </button>
    </>
  );
}
