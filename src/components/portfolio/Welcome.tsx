import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { FourSeason, Ritu } from "@/lib/season";
import { rituInfo } from "@/lib/season";
import { AnimeCharacter } from "./character/AnimeCharacter";
import { usePowerHero } from "./character/PowerHero";

const SEEN = "welcome-seen";

/** Fixed positions for the floating sparkles, so every visit looks the same. */
const SPARKS = Array.from({ length: 22 }, (_, i) => ({
  x: (i * 37 + 11) % 100,
  y: (i * 53 + 7) % 100,
  size: 6 + ((i * 7) % 11),
  delay: ((i * 13) % 30) / 10,
  time: 2.4 + ((i * 5) % 20) / 10,
}));

type Props = {
  ritu: Ritu;
  season: FourSeason;
  name: string;
  /** "Good evening", "Hello"... Empty until the date is known. */
  hello: string;
  festival?: string;
  /** Short facts from the profile, such as the course and the role. */
  highlights?: string[];
};

/** A welcome screen for every new visit. It opens once per browser session. */
export function Welcome({ ritu, season, name, hello, festival, highlights = [] }: Props) {
  const hero = usePowerHero();
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SEEN)) return;
    } catch {
      // Without storage the welcome simply shows on every load.
    }
    setOpen(true);
  }, []);

  const close = () => {
    try {
      window.sessionStorage.setItem(SEEN, "1");
    } catch {
      // Ignored: the welcome may show again on reload.
    }
    setLeaving(true);
    window.setTimeout(() => setOpen(false), 600);
  };

  useEffect(() => {
    if (!open) return;
    button.current?.focus({ preventScroll: true });
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
    // close only touches state setters and storage
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-h"
      data-testid="welcome"
      data-leaving={leaving || undefined}
      className="welcome"
    >
      <div className="welcome-card">
        <div aria-hidden="true" className="welcome-sparks">
          {SPARKS.map((spark, i) => (
            <i
              key={i}
              style={
                {
                  "--x": `${spark.x}%`,
                  "--y": `${spark.y}%`,
                  "--s": `${spark.size}px`,
                  "--d": `${spark.delay}s`,
                  "--t": `${spark.time}s`,
                } as CSSProperties
              }
            />
          ))}
        </div>
        <div aria-hidden="true" className="welcome-stage">
          <span className="welcome-ring welcome-ring-a" />
          <span className="welcome-ring welcome-ring-b" />
          <div className="welcome-girl">
            <AnimeCharacter ritu={ritu} pose={leaving ? "cast" : "wave"} />
          </div>
        </div>
        <p className="welcome-hello">{hello || "Hello"} 👋</p>
        <h2 id="welcome-h" className="welcome-title">
          Welcome to {name}’s Profile
        </h2>
        <p className="welcome-line">
          I’m {hero.name}, your guide today. {hero.line}! Thank you for stopping by: look around at
          the work, qualifications and projects, and say hi from the contact section.
        </p>
        {highlights.length > 0 && (
          <ul className="welcome-facts">
            {highlights.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        )}
        <p className="welcome-chip">
          {season} + {rituInfo(ritu).name}
          {festival ? ` · ${festival}` : ""}
        </p>
        <button ref={button} type="button" onClick={close} className="welcome-enter">
          Enter the portfolio
        </button>
        <button type="button" onClick={close} className="welcome-skip">
          Skip
        </button>
      </div>
      <span aria-hidden="true" className="welcome-flash" />
    </div>
  );
}
