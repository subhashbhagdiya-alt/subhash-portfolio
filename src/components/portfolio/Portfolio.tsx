import { useCallback, useEffect, useState } from "react";
import {
  RITU_SEASON,
  rituForDate,
  rituFromSaved,
  rituInfo,
  seasonOfYear,
  type FourSeason,
  type Ritu,
  type RituChoice,
} from "@/lib/season";
import { readSetting, writeSetting } from "@/lib/storage";
import { greeting, useToday } from "./calendar/clock";
import { festivalsOn } from "./calendar/festivals";
import { DateChip, Today } from "./calendar/Today";
import { CardEffects } from "./CardEffects";
import { Guide } from "./character/Guide";
import { HeroCharacter } from "./character/HeroCharacter";
import { certificates, experience, profile, projects, qualifications } from "./data";
import { guideStops } from "./guide/script";
import { Header } from "./Header";
import { Icon, type IconName } from "./Icon";
import { Logo } from "./Logo";
import { SeasonBackground } from "./SeasonBackground";
import { About, Certificates, Journey, Qualifications } from "./sections/Background";
import { Contact } from "./sections/Contact";
import { Person, Skills } from "./sections/Personal";
import { Projects } from "./sections/Projects";
import { Resume } from "./sections/Resume";
import { useActiveSection } from "./useActiveSection";
import { Welcome } from "./Welcome";

/** Shortcuts under the hero. Every figure is counted from data.ts. */
const glance: { href: string; icon: IconName; label: string; value: string }[] = [
  {
    href: "#qualification",
    icon: "cap",
    label: qualifications[0]!.title,
    value: qualifications[0]!.status ?? qualifications[0]!.type,
  },
  {
    href: "#qualification",
    icon: "tool",
    label: experience[0]!.role,
    value: "Previous role",
  },
  { href: "#projects", icon: "rocket", label: "Projects", value: `${projects.length} to explore` },
  {
    href: "#certificates",
    icon: "badge",
    label: "Certificates",
    value: `${certificates.length} listed`,
  },
];

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

/** Fades blocks in as they arrive. Content stays visible if this never runs. */
function useReveal() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.remove("waiting");
        observer.unobserve(entry.target);
      }
    });
    document.querySelectorAll(".reveal").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add("waiting");
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
}

/** Follows today's date in India unless the visitor picks a ritu. */
function useRitu(today: string | null) {
  const [choice, setChoice] = useState<RituChoice>("auto");

  useEffect(() => {
    // "season" is the key the earlier menu wrote.
    const saved = rituFromSaved(readSetting("ritu") ?? readSetting("season"));
    if (saved) setChoice(saved);
  }, []);

  const pick = (next: RituChoice) => {
    setChoice(next);
    writeSetting("ritu", next);
  };
  // The server and the first render use early winter until the date is known.
  const autoRitu: Ritu = today
    ? rituForDate(Number(today.slice(5, 7)) - 1, Number(today.slice(8, 10)))
    : "hemant";
  const ritu: Ritu = choice === "auto" ? autoRitu : choice;
  // Both run together: the calendar season and the ritu. A hand-picked ritu brings its season.
  const season: FourSeason =
    choice === "auto" && today
      ? seasonOfYear(Number(today.slice(5, 7)) - 1).english
      : RITU_SEASON[ritu];
  return { ritu, season, choice, autoRitu, pick };
}

export function Portfolio() {
  const today = useToday();
  const { ritu, season, choice, autoRitu, pick } = useRitu(today?.iso ?? null);
  const festivals = today ? festivalsOn(today.iso) : [];
  const mood = festivals.find((item) => item.mood)?.mood;
  const reduced = useReducedMotion();
  const [showTop, setShowTop] = useState(false);
  const section = useActiveSection();
  const [tourStep, setTourStep] = useState<number | null>(null);
  // The roaming character reports when it leaves the hero stage, and can be called back.
  const [away, setAway] = useState(false);
  const [recall, setRecall] = useState(0);
  const goToStep = useCallback((next: number | null) => {
    setTourStep(next === null ? null : Math.max(0, Math.min(guideStops.length - 1, next)));
  }, []);
  useReveal();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    // data-season picks the base colours in styles.css; data-ritu refines them in ritu.css.
    <div
      data-season={rituInfo(ritu).base}
      data-ritu={ritu}
      data-four={season}
      className="relative min-h-screen text-foreground"
    >
      <a
        href="#main"
        className="sr-only z-50 rounded bg-primary px-3 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <SeasonBackground ritu={ritu} season={season} reduced={reduced} mood={mood} />
      <CardEffects ritu={ritu} reduced={reduced} />
      <Welcome
        ritu={ritu}
        season={season}
        name={profile.name}
        hello={today ? greeting(today.hour) : ""}
        festival={festivals[0]?.name}
        highlights={glance.map((item) => `${item.label}: ${item.value}`)}
      />
      <Header choice={choice} autoRitu={autoRitu} season={season} onRitu={pick} active={section} />

      <main id="main">
        <section
          id="home"
          aria-labelledby="home-h"
          className="hero-layout mx-auto grid min-h-[100svh] max-w-6xl content-center items-center gap-6 px-5 pb-20 pt-24 lg:grid-cols-[1.2fr_.8fr] lg:gap-10"
        >
          <div className="hero-copy order-2 text-center lg:order-1 lg:text-left">
            <div className="rise mb-4">
              <DateChip />
            </div>
            <p className="hero-eyebrow rise mb-4 text-sm font-extrabold uppercase tracking-[.22em] text-primary">
              Hello, I’m {profile.name} 👋
            </p>
            <h1
              id="home-h"
              className="hero-title rise font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl"
              style={{ animationDelay: ".12s" }}
            >
              I turn ideas into <span className="text-neon">digital projects</span>.
            </h1>
            <p
              className="hero-description rise mx-auto mt-5 max-w-xl text-base text-muted-foreground sm:text-xl lg:mx-0"
              style={{ animationDelay: ".24s" }}
            >
              Building ideas into digital experiences. I’m a student and aspiring creator exploring
              AI, web and app projects.
            </p>
            <div
              className="rise mt-8 flex flex-wrap justify-center gap-3 lg:justify-start"
              style={{ animationDelay: ".36s" }}
            >
              <a
                href="#projects"
                className="rounded-full bg-[image:var(--gradient-neon)] px-7 py-3.5 font-semibold text-primary-foreground shadow-[var(--shadow-neon)] transition-transform hover:scale-105"
              >
                View projects
              </a>
              <a
                href="#about"
                className="glass rounded-full px-7 py-3.5 font-semibold transition-colors hover:bg-secondary"
              >
                About me
              </a>
            </div>
          </div>
          <div className="hero-visual order-1 lg:order-2">
            <HeroCharacter
              ritu={ritu}
              reduced={reduced}
              onTour={() => goToStep(0)}
              hello={today ? greeting(today.hour) : undefined}
              festival={festivals[0]?.name}
              away={away}
              onRecall={() => setRecall((n) => n + 1)}
            />
          </div>
          <ul className="rise order-3 col-span-full mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {glance.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="glass tone cap flex h-full flex-col items-start gap-3 rounded-2xl p-4 transition-transform hover:-translate-y-1 sm:flex-row sm:items-center"
                >
                  <span className="card-icon">
                    <Icon name={item.icon} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display font-bold leading-tight">{item.label}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{item.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <Today shown={ritu} onPick={pick} />
        <About />
        <Qualifications />
        <Resume />
        <Journey />
        <Certificates />
        <Projects />
        <Person />
        <Skills />
        <Contact />
      </main>

      <footer className="border-t border-border px-5 pb-28 pt-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
          <div className="flex items-center gap-2">
            <Logo className="size-6" />
            <span>{profile.name} | Digital Portfolio</span>
          </div>
          <p suppressHydrationWarning>
            Building ideas into digital experiences. © {new Date().getFullYear()}
          </p>
        </div>
      </footer>

      <Guide
        ritu={ritu}
        reduced={reduced}
        section={section}
        step={tourStep}
        onStep={goToStep}
        pastHero={showTop}
        away={away}
        onAway={setAway}
        recall={recall}
      />
      <a
        href="#home"
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        className={`${tourStep === null ? "" : "max-sm:hidden"} glass fixed bottom-4 right-4 z-30 grid size-12 place-items-center rounded-full transition-all ${showTop ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
      >
        ↑
      </a>
    </div>
  );
}
