import { useEffect, useRef, useState } from "react";
import type { Ritu } from "@/lib/season";
import { AnimeCharacter } from "./AnimeCharacter";
import { usePowerHero } from "./PowerHero";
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
  const burstBox = useRef<HTMLSpanElement>(null);
  const timer = useRef<number>(undefined);
  const [waving, setWaving] = useState(false);
  const [act, setAct] = useState(0);
  const selectedHero = usePowerHero();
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

  /** A burst of stars and an expanding ring, drawn straight onto the stage and then removed. */
  const burst = () => {
    const box = burstBox.current;
    if (!box || reduced || typeof box.animate !== "function") return;
    const make = (css: string) => {
      const el = document.createElement("span");
      el.style.cssText = `position:absolute;${css}`;
      box.appendChild(el);
      return el;
    };
    const ring = make(
      "left:-60px;top:-60px;width:120px;height:120px;border-radius:50%;border:3px solid currentColor;",
    );
    ring.animate([{ transform: "scale(.3)" }, { transform: "scale(2.6)" }], {
      duration: 900,
      easing: "ease-out",
      fill: "forwards",
    });
    ring.animate([{ opacity: 0.9 }, { opacity: 0.6, offset: 0.4 }, { opacity: 0 }], {
      duration: 900,
      easing: "linear",
      fill: "forwards",
    }).onfinish = () => ring.remove();
    for (let i = 0; i < 14; i++) {
      const angle = (i / 14) * Math.PI * 2 + Math.random() * 0.4;
      const reach = 90 + Math.random() * 80;
      const size = 14 + Math.random() * 12;
      const star = make(
        `left:${-size / 2}px;top:${-size / 2}px;width:${size}px;height:${size}px;background:${i % 3 === 0 ? "#fff" : "currentColor"};clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);`,
      );
      const duration = 800 + Math.random() * 500;
      // Flight eases out, while the fade stays linear so the stars remain visible on the way.
      star.animate(
        [
          { transform: "translate(0,0) scale(.2) rotate(0deg)" },
          {
            transform: `translate(${Math.cos(angle) * reach}px,${Math.sin(angle) * reach}px) scale(1) rotate(180deg)`,
          },
        ],
        { duration, easing: "cubic-bezier(.2,.8,.3,1)", fill: "forwards" },
      );
      star.animate([{ opacity: 1 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }], {
        duration,
        easing: "linear",
        fill: "forwards",
      }).onfinish = () => star.remove();
    }
  };

  const tap = () => {
    if (away) return onRecall?.();
    burst();
    setWaving(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setWaving(false), 1800);
  };

  const pose: Pose = waving ? "wave" : SHOW[act]!;

  return (
    <figure className="mx-auto flex flex-col items-center">
      <div className="bubble hero-bubble mb-3 max-w-[17rem] text-center">
        <p className="text-sm">
          {hello ? `${hello}! ` : ""}I’m {selectedHero.name}. {selectedHero.action}! Want to see
          around?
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
        <span
          ref={burstBox}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[55%] z-10 size-0 text-primary"
        />
        <span className="hero-figure">
          {/* The key replays the little hop each time the hero changes trick. */}
          <span key={pose} className="hero-hop block size-full">
            <AnimeCharacter ritu={ritu} pose={pose} />
          </span>
        </span>
      </button>
      <figcaption className="mt-3 text-center text-sm text-muted-foreground">
        <span aria-live="polite">
          {away
            ? "Out exploring. Tap the circle to call back."
            : waving
              ? "Hi there!"
              : `${selectedHero.name} • ${selectedHero.action} • ${CAPTION[ritu]}`}
        </span>
      </figcaption>
    </figure>
  );
}
