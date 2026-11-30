import { useEffect, useRef, useState } from "react";
import type { Season } from "@/lib/season";
import { AnimeCharacter } from "./AnimeCharacter";
import { useLook } from "./useLook";

const CAPTION: Record<Season, string> = {
  spring: "Spring blooms",
  summer: "Dressed for summer",
  autumn: "Autumn colours",
  winter: "Wrapped up for winter",
  rain: "Ready for the rain",
  vasant: "Vasant ke phool",
  grishma: "Grishma sunshine",
  varsha: "Varsha rain",
  sharad: "Sharad skies",
  hemant: "Hemant chill",
  shishir: "Shishir winter",
};

export function HeroCharacter({ season, reduced }: { season: Season; reduced: boolean }) {
  const stage = useRef<HTMLButtonElement>(null);
  const timer = useRef<number>(undefined);
  const [waving, setWaving] = useState(false);
  useLook(stage, !reduced);

  // Idle animation pauses while the hero is off screen.
  useEffect(() => {
    const el = stage.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      el.classList.toggle("paused", !entry?.isIntersecting);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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

  const wave = () => {
    setWaving(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setWaving(false), 1800);
  };

  return (
    <figure className="mx-auto flex flex-col items-center">
      <button
        ref={stage}
        type="button"
        onClick={wave}
        aria-label="Say hello to the character"
        data-testid="hero-character"
        className={`hero-stage relative h-48 w-36 rounded-[45%_45%_2rem_2rem] sm:h-80 sm:w-60 lg:h-[28rem] lg:w-80 ${waving ? "is-waving" : ""}`}
      >
        <span aria-hidden="true" className="hero-halo" />
        <span className="hero-figure">
          <AnimeCharacter season={season} />
        </span>
      </button>
      <figcaption className="mt-3 text-center text-sm text-muted-foreground">
        <span aria-live="polite">{waving ? "Hi there!" : CAPTION[season]}</span>
      </figcaption>
    </figure>
  );
}
