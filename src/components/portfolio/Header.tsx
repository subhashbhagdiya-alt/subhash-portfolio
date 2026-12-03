import { useEffect, useState } from "react";
import type { FourSeason, Ritu, RituChoice } from "@/lib/season";
import { nav, profile } from "./data";
import { Logo } from "./Logo";
import { RituPicker } from "./RituPicker";

type Props = {
  choice: RituChoice;
  autoRitu: Ritu;
  season: FourSeason;
  onRitu: (choice: RituChoice) => void;
  /** The section currently on screen. */
  active: string;
};

export function Header({ choice, autoRitu, season, onRitu, active }: Props) {
  const [menu, setMenu] = useState(false);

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
        className="glass relative mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-2xl px-3 py-2.5 sm:px-4"
      >
        <a href="#home" className="flex shrink-0 items-center gap-2 font-display font-bold">
          <Logo className="size-8" />
          <span>{profile.name}</span>
        </a>
        <ul className="hidden items-center text-sm text-muted-foreground lg:flex">
          {links(false)}
        </ul>
        <div className="flex items-center gap-2">
          <RituPicker choice={choice} autoRitu={autoRitu} season={season} onPick={onRitu} />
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
        <span aria-hidden="true" className="scroll-progress" />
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
