import { useEffect, useState } from "react";
import type { Season, SeasonChoice } from "@/lib/season";
import { nav, profile } from "./data";
import { Logo } from "./Logo";

const FOUR_SEASONS: { id: Season; label: string; icon: string }[] = [
  { id: "spring", label: "Spring", icon: "🌸" }, { id: "summer", label: "Summer", icon: "☀️" },
  { id: "autumn", label: "Autumn", icon: "🍂" }, { id: "winter", label: "Winter", icon: "❄️" },
];
const SIX_RITU: { id: Season; label: string; icon: string }[] = [
  { id: "vasant", label: "Vasant", icon: "🌸" }, { id: "grishma", label: "Grishma", icon: "☀️" },
  { id: "varsha", label: "Varsha", icon: "🌧️" }, { id: "sharad", label: "Sharad", icon: "🍁" },
  { id: "hemant", label: "Hemant", icon: "🌫️" }, { id: "shishir", label: "Shishir", icon: "❄️" },
];

/** The last section whose top has passed the upper third of the screen. */
function useActiveSection() {
  const [active, setActive] = useState<string>(nav[0].id);
  useEffect(() => {
    const update = () => {
      const atEnd =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current: string = nav[0].id;
      for (const { id } of nav) {
        const el = document.getElementById(id);
        if (el && (atEnd || el.getBoundingClientRect().top <= window.innerHeight * 0.35))
          current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return active;
}

type Props = {
  choice: SeasonChoice;
  autoSeason: Season;
  onSeason: (choice: SeasonChoice) => void;
};

export function Header({ choice, autoSeason, onSeason }: Props) {
  const [menu, setMenu] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    if (!menu) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  const links = (mobile: boolean) =>
    nav.map(({ label, id }) => (
      <li key={id}>
        <a
          href={`#${id}`}
          aria-current={active === id ? "location" : undefined}
          onClick={() => setMenu(false)}
          className={`block rounded-full transition-colors hover:text-foreground aria-[current]:bg-secondary aria-[current]:text-foreground ${mobile ? "px-4 py-3" : "px-2.5 py-1.5"}`}
        >
          {label}
        </a>
      </li>
    ));

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3">
      <nav
        aria-label="Main"
        className="glass mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-2xl px-3 py-2.5 sm:px-4"
      >
        <a href="#home" className="flex shrink-0 items-center gap-2 font-display font-bold">
          <Logo className="size-8" />
          <span>{profile.name}</span>
        </a>
        <ul className="hidden items-center text-sm text-muted-foreground lg:flex">
          {links(false)}
        </ul>
        <div className="flex items-center gap-2">
          <details className="relative">
            <summary className="glass cursor-pointer list-none rounded-full px-3 py-2 text-xs font-semibold">
              {choice === "auto" ? `Auto · ${autoSeason}` : choice[0].toUpperCase() + choice.slice(1)}
            </summary>
            <div className="glass absolute right-0 top-full mt-2 w-64 max-h-[70svh] overflow-y-auto rounded-2xl p-3 shadow-2xl">
              <button type="button" onClick={(event) => { onSeason("auto"); event.currentTarget.closest("details")?.removeAttribute("open"); }} aria-pressed={choice === "auto"} className="mb-3 w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-secondary">◎ Auto · Current ritu ({autoSeason})</button>
              <p className="mb-1 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">4 Seasons</p>
              <div className="grid grid-cols-2 gap-1">
                {FOUR_SEASONS.map(s => <button key={s.id} type="button" onClick={(event) => { onSeason(s.id); event.currentTarget.closest("details")?.removeAttribute("open"); }} aria-pressed={choice === s.id} className={`rounded-xl px-2 py-2 text-left text-sm hover:bg-secondary ${choice === s.id ? "bg-secondary text-foreground" : ""}`}>{s.icon} {s.label}</button>)}
              </div>
              <p className="mb-1 mt-3 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">6 Indian Ritu</p>
              <div className="grid grid-cols-2 gap-1">
                {SIX_RITU.map(s => <button key={s.id} type="button" onClick={(event) => { onSeason(s.id); event.currentTarget.closest("details")?.removeAttribute("open"); }} aria-pressed={choice === s.id} className={`rounded-xl px-2 py-2 text-left text-sm hover:bg-secondary ${choice === s.id ? "bg-secondary text-foreground" : ""}`}>{s.icon} {s.label}</button>)}
              </div>
            </div>
          </details>
          <button type="button" className="rounded-xl border border-border px-3 py-2 lg:hidden" aria-expanded={menu} aria-controls="mobile-nav" onClick={() => setMenu(!menu)}>
            <span className="sr-only">Menu</span><span aria-hidden="true">{menu ? "✕" : "☰"}</span>
          </button>
        </div>
      </nav>
      {menu && (
        <ul
          id="mobile-nav"
          className="mx-auto mt-2 grid max-h-[calc(100svh-6rem)] max-w-6xl grid-cols-2 gap-1 overflow-y-auto rounded-2xl border border-border bg-popover p-2 text-muted-foreground shadow-2xl lg:hidden"
        >
          {links(true)}
        </ul>
      )}
    </header>
  );
}
