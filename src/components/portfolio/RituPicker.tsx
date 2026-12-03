import { useEffect, useRef, useState } from "react";
import {
  FOUR_SEASONS,
  RITUS,
  rituInfo,
  SEASON_RITU,
  type FourSeason,
  type Ritu,
  type RituChoice,
} from "@/lib/season";

type Props = {
  choice: RituChoice;
  autoRitu: Ritu;
  season: FourSeason;
  onPick: (choice: RituChoice) => void;
};

/** One header button that opens the list of six ritus and the automatic setting. */
export function RituPicker({ choice, autoRitu, season, onPick }: Props) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const current = rituInfo(choice === "auto" ? autoRitu : choice);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    const onDown = (event: PointerEvent) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const pick = (next: RituChoice) => {
    onPick(next);
    setOpen(false);
  };
  const row = (id: RituChoice, icon: string, label: string, detail?: string) => (
    <li key={label}>
      <button
        type="button"
        aria-pressed={choice === id}
        onClick={() => pick(id)}
        className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-secondary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
      >
        <span aria-hidden="true" className="w-5 text-center">
          {icon}
        </span>
        <span>
          <span className="block text-sm font-bold">{label}</span>
          {detail && <span className="block text-xs opacity-75">{detail}</span>}
        </span>
      </button>
    </li>
  );
  const heading = "px-3 pb-1 pt-3 text-xs font-bold text-muted-foreground";

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        data-testid="ritu-button"
        aria-expanded={open}
        aria-controls="ritu-menu"
        aria-label={`Season and ritu: ${season} and ${current.name}${choice === "auto" ? ", automatic" : ""}`}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 rounded-full border border-border px-3 py-2 text-xs font-semibold transition-colors hover:bg-secondary"
      >
        <span aria-hidden="true" className="text-primary">
          {current.icon}
        </span>
        {season} + {current.name}
        <span aria-hidden="true" className="text-muted-foreground">
          ▾
        </span>
      </button>
      {open && (
        <div
          id="ritu-menu"
          className="absolute right-0 top-full mt-3 max-h-[calc(100svh-6rem)] w-60 overflow-y-auto rounded-2xl border border-border bg-popover p-2 shadow-2xl"
        >
          <ul>{row("auto", "◎", "Auto", `Follows today: ${rituInfo(autoRitu).name}`)}</ul>
          <p className={heading}>4 Seasons</p>
          <ul className="grid grid-cols-2 gap-1">
            {FOUR_SEASONS.map(({ english }) => {
              const id = SEASON_RITU[english];
              return row(id, rituInfo(id).icon, english);
            })}
          </ul>
          <p className={heading}>6 Indian Ritu</p>
          <ul>{RITUS.map((r) => row(r.id, r.icon, `${r.name} ${r.hindi}`, r.english))}</ul>
        </div>
      )}
    </div>
  );
}
