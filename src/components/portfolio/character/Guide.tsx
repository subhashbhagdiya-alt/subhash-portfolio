import { useEffect, useRef, useState } from "react";
import { readSetting, writeSetting } from "@/lib/storage";
import type { Ritu } from "@/lib/season";
import { guideStops } from "../guide/script";
import { AnimeCharacter } from "./AnimeCharacter";
import { createRoamer } from "./engine";
import type { Pose } from "./poses";
import { useLook } from "./useLook";

type Props = {
  ritu: Ritu;
  reduced: boolean;
  /** The section currently on screen. */
  section: string;
  /** Position in the tour, or null when no tour is running. */
  step: number | null;
  onStep: (step: number | null) => void;
  /** True once the visitor has scrolled past the top of the page. */
  pastHero: boolean;
  /** True while the character has left the hero stage. */
  away: boolean;
  onAway: (away: boolean) => void;
  /** Goes up each time the visitor calls the character back to the stage. */
  recall: number;
};

/**
 * A small character that roams the screen, plays with the cards, explains each
 * section and can lead a tour of the whole profile.
 */
export function Guide({
  ritu,
  reduced,
  section,
  step,
  onStep,
  pastHero,
  away,
  onAway,
  recall,
}: Props) {
  const [visible, setVisible] = useState(true);
  /** Section whose tip is open outside a tour. */
  const [tip, setTip] = useState<string | null>(null);
  const [pose, setPose] = useState<Pose>("idle");
  const [say, setSay] = useState<string | null>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const roamer = useRef<ReturnType<typeof createRoamer>>(null);
  const ritual = useRef(ritu);
  const seen = useRef(new Set<string>());
  const touring = step !== null;
  const shown = visible || touring;
  const talking = touring || tip !== null;
  const finished = step === guideStops.length - 1;
  const talkPose: Pose = !touring ? "wave" : finished ? "cheer" : "point";

  useEffect(() => {
    ritual.current = ritu;
  }, [ritu]);

  useEffect(() => {
    if (readSetting("mascot") === "off") setVisible(false);
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!shown || !el) return;
    const engine = createRoamer(el, reduced, {
      pose: setPose,
      say: setSay,
      away: onAway,
      ritu: () => ritual.current,
    });
    roamer.current = engine;
    return () => {
      engine.destroy();
      roamer.current = null;
    };
  }, [shown, reduced, onAway]);

  // Runs after the effect above, so a new roamer also learns that a bubble is open.
  useEffect(() => {
    if (talking) roamer.current?.talk(talkPose);
    else roamer.current?.hush();
  }, [talking, talkPose, step, tip, shown, reduced]);

  useEffect(() => {
    if (recall) roamer.current?.recall();
  }, [recall]);

  useLook(wrap, shown && !reduced);

  // On wide screens the guide offers one short tip the first time each section appears.
  useEffect(() => {
    setTip(null);
    if (touring || !visible || window.innerWidth < 1024) return;
    if (seen.current.has(section) || !guideStops.some((s) => s.id === section)) return;
    let close = 0;
    const open = window.setTimeout(() => {
      // No interruptions while someone is filling in a field.
      if (document.activeElement?.matches("input,textarea,select")) return;
      seen.current.add(section);
      setTip(section);
      close = window.setTimeout(() => setTip(null), 7000);
    }, 700);
    return () => {
      window.clearTimeout(open);
      window.clearTimeout(close);
    };
  }, [section, touring, visible]);

  // A tip makes way as soon as someone starts typing.
  useEffect(() => {
    if (!tip) return;
    const onFocus = (event: FocusEvent) => {
      if (event.target instanceof Element && event.target.matches("input,textarea,select"))
        setTip(null);
    };
    document.addEventListener("focusin", onFocus);
    return () => document.removeEventListener("focusin", onFocus);
  }, [tip]);

  // Each tour step brings its section into view.
  useEffect(() => {
    if (step === null) return;
    const stop = guideStops[step];
    if (!stop) return;
    document
      .getElementById(stop.id)
      ?.scrollIntoView?.({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }, [step, reduced]);

  useEffect(() => {
    if (!talking) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || document.querySelector("dialog[open]")) return;
      setTip(null);
      onStep(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [talking, onStep]);

  const toggle = () => {
    setVisible(!shown);
    setTip(null);
    setSay(null);
    onStep(null);
    writeSetting("mascot", shown ? "off" : "on");
  };

  const startTour = () => {
    const here = guideStops.findIndex((s) => s.id === section);
    onStep(Math.max(0, here));
  };

  const stop = step !== null ? guideStops[step] : guideStops.find((s) => s.id === tip);
  const controls = pastHero || away;

  return (
    <>
      {/* A magic reading rail: it fills as the page is read, and a star rides its tip. */}
      {shown && !reduced && (
        <div
          aria-hidden="true"
          data-testid="read-rail"
          className={`pointer-events-none fixed left-0 top-0 z-20 h-dvh w-[3px] bg-primary/10 transition-opacity duration-500 ${pastHero ? "opacity-100" : "opacity-0"}`}
        >
          <div
            className="w-full bg-gradient-to-b from-transparent to-primary"
            style={{ height: "calc(var(--read, 0) * 100%)" }}
          />
          <span
            className="absolute -left-[5px] size-[13px] animate-pulse bg-primary [clip-path:polygon(50%_0,62%_38%,100%_50%,62%_62%,50%_100%,38%_62%,0_50%,38%_38%)]"
            style={{ top: "calc(var(--read, 0) * 100% - 6px)" }}
          />
        </div>
      )}
      {shown && (
        <div
          ref={wrap}
          data-testid="mascot"
          data-pose={pose}
          // Never changes: the engine adds and removes its own classes on this element.
          className="roamer is-home"
        >
          <div className="roamer-body">
            <div aria-hidden="true" className="roamer-figure" onClick={() => roamer.current?.tap()}>
              <AnimeCharacter ritu={ritu} pose={pose} ink="light" />
            </div>
          </div>
          {say && !talking && (
            <span aria-hidden="true" key={say} className="roamer-say">
              {say}
            </span>
          )}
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
      {/* The top of the page has its own tour button, so these wait until they are needed. */}
      <div
        className={`guide-controls fixed bottom-4 left-4 z-30 flex gap-2 transition-all ${controls ? "" : "invisible translate-y-4 opacity-0"} ${touring ? "is-touring" : ""}`}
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
