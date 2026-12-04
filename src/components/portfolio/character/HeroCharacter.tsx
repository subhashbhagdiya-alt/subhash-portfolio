import { useEffect, useRef, useState } from "react";
import type { Ritu } from "@/lib/season";
import { AnimeCharacter } from "./AnimeCharacter";
import { usePowerHero } from "./PowerHero";
import { Robot3D } from "./Robot3D";
import type { Pose } from "./poses";
import { useLook } from "./useLook";

const CAPTION: Record<Ritu, string> = {
  vasant: "Dressed for Vasant, the spring",
  grishma: "Dressed for Grishma, the summer",
  varsha: "Ready for Varsha, the rains",
  sharad: "Dressed for Sharad, the autumn",
  hemant: "Cosy for Hemant, the early winter",
  shishir: "Wrapped up for Shishir, deep winter",
};

/** What the character gets up to while it is on the stage. */
const SHOW: Pose[] = ["idle", "wave", "dance", "wink", "cast", "cheer", "jump", "fix", "point"];

type Props = {
  ritu: Ritu;
  reduced: boolean;
  onTour: () => void;
  /** Time-of-day greeting, once the clock is known. */
  hello?: string;
  /** Today's festival or special day, if one is listed. */
  festival?: string;
  /** True while the character is out roaming the page. */
  away?: boolean;
  onRecall?: () => void;
};

export function HeroCharacter({
  ritu,
  reduced,
  onTour,
  hello,
  festival,
  away = false,
  onRecall,
}: Props) {
  const stage = useRef<HTMLButtonElement>(null);
  const timer = useRef<number>(undefined);
  const [waving, setWaving] = useState(false);
  const [act, setAct] = useState(0);
  const selectedHero = usePowerHero();
  const [robot, setRobot] = useState(false);
  const who = robot ? "Robo" : selectedHero.name;
  useLook(stage, !reduced);

  // Idle animation pauses while the hero is off screen.
  useEffect(() => {
    const el = stage.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      el.toggleAttribute("data-paused", !entry?.isIntersecting);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // A new trick every few seconds.
  useEffect(() => {
    if (reduced || away) return;
    const next = window.setInterval(() => {
      if (!stage.current?.hasAttribute("data-paused")) setAct((n) => (n + 1) % SHOW.length);
    }, 2600);
    return () => window.clearInterval(next);
  }, [reduced, away]);

  // Parallax: the character drifts as the hero scrolls away.
  useEffect(() => {
    const el = stage.current;
    if (!el || reduced) return;
    const onScroll = () => {
      const amount = Math.min(1, window.scrollY / window.innerHeight);
      el.style.setProperty("--scroll", amount.toFixed(3));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      el.style.removeProperty("--scroll");
    };
  }, [reduced]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const tap = () => {
    if (away) return onRecall?.();
    setWaving(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setWaving(false), 1800);
  };

  const pose: Pose = waving ? "wave" : SHOW[act]!;

  return (
    <figure className="mx-auto flex flex-col items-center">
      <div className="bubble hero-bubble mb-3 max-w-[17rem] text-center">
        <p className="text-sm">
          {hello ? `${hello}! ` : ""}I’m {who}. {robot ? "Wave hello" : selectedHero.action}! Want
          to see around?
        </p>
        {festival && <p className="mt-1 text-xs font-bold text-primary">Today: {festival}</p>}
        <button
          type="button"
          onClick={onTour}
          className="mt-2 rounded-full bg-primary px-4 py-1.5 text-xs font-bold text-primary-foreground transition-transform hover:scale-105"
        >
          Take the tour
        </button>
      </div>
      <button
        ref={stage}
        type="button"
        onClick={tap}
        aria-label={away ? "Call the character back" : "Say hello to the character"}
        data-testid="hero-character"
        className={`hero-stage relative h-48 w-36 rounded-[45%_45%_2rem_2rem] sm:h-80 sm:w-60 lg:h-[min(25rem,44svh)] lg:w-72 ${away ? "is-out" : ""}`}
      >
        <span aria-hidden="true" className="hero-halo" />
        <span aria-hidden="true" className="hero-circle" />
        <span className="hero-figure">
          <Robot3D pose={pose} reduced={reduced} onReady={setRobot}>
            {/* The key replays the little hop each time the drawn hero changes trick. */}
            <span key={pose} className="hero-hop block size-full">
              <AnimeCharacter ritu={ritu} pose={pose} />
            </span>
          </Robot3D>
        </span>
      </button>
      <figcaption className="mt-3 text-center text-sm text-muted-foreground">
        <span aria-live="polite">
          {away
            ? "Out exploring. Tap the circle to call back."
            : waving
              ? "Hi there!"
              : `${who} • ${robot ? "3D guide" : selectedHero.action} • ${CAPTION[ritu]}`}
        </span>
      </figcaption>
    </figure>
  );
}
