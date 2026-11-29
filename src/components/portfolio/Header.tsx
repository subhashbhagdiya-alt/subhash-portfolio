import { useEffect, useState } from "react";
import type { Season, SeasonChoice } from "@/lib/season";
import { nav, profile } from "./data";
import { Logo } from "./Logo";

const SEASONS: { id: SeasonChoice; label: string; icon: string }[] = [
  { id: "auto", label: "Auto", icon: "◎" },
  { id: "summer", label: "Summer", icon: "☀" },
  { id: "winter", label: "Winter", icon: "❄" },
  { id: "rain", label: "Rain", icon: "☂" },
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
          <div
            role="group"
            aria-label="Season theme"
            className="flex rounded-full border border-border p-1"
          >
            {SEASONS.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={choice === s.id}
                aria-label={s.id === "auto" ? `Auto (currently ${autoSeason})` : s.label}
                title={s.id === "auto" ? `Auto (${autoSeason})` : s.label}
                onClick={() => onSeason(s.id)}
                className={`min-w-8 rounded-full px-2 py-1.5 text-xs font-medium transition-colors ${choice === s.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                <span aria-hidden="true">{s.icon}</span>
              </button>
            ))}
          </div>
          <button
            type="button"
            className="rounded-xl border border-border px-3 py-2 lg:hidden"
            aria-expanded={menu}
            aria-controls="mobile-nav"
            onClick={() => setMenu(!menu)}
          >
            <span className="sr-only">Menu</span>
            <span aria-hidden="true">{menu ? "✕" : "☰"}</span>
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
