import { useCallback, useEffect, useRef, useState } from "react";
import { readSetting, writeSetting } from "@/lib/storage";
import type { Season } from "@/lib/season";
import { guideStops } from "../guide/script";
import { AnimeCharacter } from "./AnimeCharacter";
import { useLook } from "./useLook";

const READABLE = "h1,h2,h3,h4,p,a,button,summary,li,dl,dialog,input";

type Props = {
  season: Season;
  reduced: boolean;
  /** The section currently on screen. */
  section: string;
  /** Position in the tour, or null when no tour is running. */
  step: number | null;
  onStep: (step: number | null) => void;
  /** True once the visitor has scrolled past the top of the page. */
  pastHero: boolean;
};

/**
 * A small character that walks along the bottom of the screen as the visitor
 * scrolls, explains each section and can lead a tour of the whole profile.
 */
export function Guide({ season, reduced, section, step, onStep, pastHero }: Props) {
  const [visible, setVisible] = useState(true);
  /** Section whose tip is open outside a tour. */
  const [tip, setTip] = useState<string | null>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const waveTimer = useRef<number>(undefined);
  const seen = useRef(new Set<string>());
  const touring = step !== null;
  const shown = visible || touring;

  useEffect(() => {
    if (readSetting("mascot") === "off") setVisible(false);
  }, []);

  const wave = useCallback(() => {
    const el = wrap.current;
    if (!el || el.classList.contains("is-waving")) return;
    el.classList.add("is-waving");
    waveTimer.current = window.setTimeout(() => el.classList.remove("is-waving"), 1500);
  }, []);

  useLook(wrap, shown && !reduced, wave);

  // On wide screens the guide offers one short tip the first time each section appears.
  useEffect(() => {
    setTip(null);
    if (touring || !visible || window.innerWidth < 1024) return;
    if (seen.current.has(section) || !guideStops.some((s) => s.id === section)) return;
    let close = 0;
    const open = window.setTimeout(() => {
      seen.current.add(section);
      setTip(section);
      close = window.setTimeout(() => setTip(null), 7000);
    }, 700);
    return () => {
      window.clearTimeout(open);
      window.clearTimeout(close);
    };
  }, [section, touring, visible]);

  // Each tour step brings its section into view.
  useEffect(() => {
    if (step === null) return;
    const stop = guideStops[step];
    if (!stop) return;
    document
      .getElementById(stop.id)
      ?.scrollIntoView?.({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }, [step, reduced]);

  const open = touring || tip !== null;
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || document.querySelector("dialog[open]")) return;
      setTip(null);
      onStep(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onStep]);

  useEffect(() => {
    const el = wrap.current;
    if (!shown || !el) return;
    let frame = 0;
    let settle = 0;
    let x: number | undefined;
    let last = 0;

    const target = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / max));
      const narrow = window.innerWidth < 640;
      const width = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0;
      const start = narrow ? 8 : 250;
      const end = window.innerWidth - width - (narrow ? 8 : 100);
      return start + Math.max(0, end - start) * (reduced ? 0 : progress);
    };

    // Outside a tour, step aside while the hero character is on screen.
    const showWhenPastHero = () => {
      el.classList.toggle("is-away", !touring && window.scrollY < window.innerHeight * 0.6);
    };

    const fadeOverText = () => {
      const figure = el.firstElementChild;
      if (touring || !figure || typeof document.elementsFromPoint !== "function") return;
      const box = figure.getBoundingClientRect();
      // Check head, body and feet, because text can sit behind any of them.
      const covering = [0.2, 0.5, 0.8].some((height) =>
        document
          .elementsFromPoint(box.left + box.width / 2, box.top + box.height * height)
          .some((node) => !el.contains(node) && node.closest(READABLE)),
      );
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
      // Walk forwards; once stopped, turn toward the middle of the page.
      const right = moving ? distance > 0 : x < window.innerWidth / 2;
      el.style.setProperty("--face", right ? "1" : "-1");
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

    el.classList.remove("is-faded");
    showWhenPastHero();
    step();
    window.addEventListener("scroll", onMove, { passive: true });
    window.addEventListener("resize", onMove);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      window.removeEventListener("scroll", onMove);
      window.removeEventListener("resize", onMove);
    };
  }, [shown, touring, reduced]);

  useEffect(() => () => window.clearTimeout(waveTimer.current), []);

  const toggle = () => {
    setVisible(!shown);
    setTip(null);
    onStep(null);
    writeSetting("mascot", shown ? "off" : "on");
  };

  const startTour = () => {
    const here = guideStops.findIndex((s) => s.id === section);
    onStep(Math.max(0, here));
  };

  const stop = step !== null ? guideStops[step] : guideStops.find((s) => s.id === tip);
  const finished = step === guideStops.length - 1;
  const pose = !touring ? "" : `is-touring ${finished ? "is-cheering" : "is-pointing"}`;

  return (
    <>
      {shown && (
        <div ref={wrap} data-testid="mascot" className={`guide is-away ${pose}`}>
          <div aria-hidden="true" className="guide-figure">
            <AnimeCharacter season={season} />
          </div>
          <div aria-live="polite">
            {stop && (
              <div key={stop.id} data-testid="guide-bubble" className="bubble guide-bubble">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-display text-base font-extrabold text-primary">{stop.title}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setTip(null);
                      onStep(null);
                    }}
                    aria-label={touring ? "End tour" : "Close tip"}
                    className="-mr-1 -mt-1 rounded-full px-2 py-0.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
                  >
                    ✕
                  </button>
                </div>
                <p className="mt-1 text-sm leading-relaxed">{stop.line}</p>
                {step !== null ? (
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="text-xs text-muted-foreground">
                      {step + 1} of {guideStops.length}
                    </span>
                    <span className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => onStep(step - 1)}
                        disabled={step === 0}
                        className="rounded-full border border-border px-3 py-1.5 text-xs font-semibold disabled:opacity-40"
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={() => onStep(finished ? null : step + 1)}
                        className="rounded-full bg-primary px-4 py-1.5 text-xs font-bold text-primary-foreground"
                      >
                        {finished ? "Finish" : "Next"}
                      </button>
                    </span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={startTour}
                    className="mt-3 rounded-full bg-primary px-4 py-1.5 text-xs font-bold text-primary-foreground"
                  >
                    Tour from here
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
      {/* The top of the page has its own tour button, so these wait until it scrolls away. */}
      <div
        className={`guide-controls fixed bottom-4 left-4 z-30 flex gap-2 transition-all ${pastHero ? "" : "invisible translate-y-4 opacity-0"} ${touring ? "is-touring" : ""}`}
      >
        {!touring && (
          <button
            type="button"
            onClick={startTour}
            className="rounded-full bg-primary px-4 py-2.5 text-xs font-bold text-primary-foreground shadow-[var(--shadow-neon)]"
          >
            Guide me
          </button>
        )}
        <button
          type="button"
          onClick={toggle}
          className="glass rounded-full px-4 py-2.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
        >
          {shown ? "Hide guide" : "Show guide"}
        </button>
      </div>
    </>
  );
}
