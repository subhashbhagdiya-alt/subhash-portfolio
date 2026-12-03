import { FOUR_SEASONS, RITUS, rituForDate, seasonOfYear, type Ritu } from "@/lib/season";
import { Section } from "../ui";
import { formatDay, formatListDate, formatTime, indiaDate, useNow } from "./clock";
import { DATED_UNTIL, festivalsOn, upcomingAfter } from "./festivals";

const monthOf = (iso: string) => Number(iso.slice(5, 7)) - 1;
const dayOf = (iso: string) => Number(iso.slice(8, 10));

/** A one-line date, time and ritu for the top of the page. */
export function DateChip() {
  const now = useNow(15_000);
  let text = "Today’s date, season and festivals";
  if (now) {
    const iso = indiaDate(now);
    const ritu = rituForDate(monthOf(iso), dayOf(iso));
    const info = RITUS.find((item) => item.id === ritu)!;
    const season = seasonOfYear(monthOf(iso)).english;
    text = `${formatDay(now, "short")}, ${formatTime(now)} IST · ${season} + ${info.name} ritu`;
  }
  return (
    <a
      href="#today"
      data-testid="date-chip"
      className="glass inline-block rounded-full px-4 py-2 text-xs font-semibold transition-colors hover:bg-secondary sm:text-sm"
    >
      {text}
    </a>
  );
}

type Props = { shown: Ritu; onPick: (ritu: Ritu) => void };

/** Live date and time, the four seasons, the six ritus and festival days. */
export function Today({ shown, onPick }: Props) {
  const now = useNow();
  const iso = now ? indiaDate(now) : null;
  const season = iso ? seasonOfYear(monthOf(iso)) : null;
  const ritu = iso ? rituForDate(monthOf(iso), dayOf(iso)) : null;
  const festivals = iso ? festivalsOn(iso) : [];
  const next = iso ? upcomingAfter(iso, 5) : [];

  return (
    <Section
      id="today"
      icon="spark"
      title="Today in India."
      intro="The date and time, the season, the ritu and the festivals around today."
    >
      <div data-testid="today" className="grid gap-5 lg:grid-cols-3">
        <div className="glass cap rounded-3xl p-6 pt-8">
          <h3 className="font-display text-xl font-bold">Date and time</h3>
          <p className="mt-4 font-display text-4xl font-extrabold tabular-nums text-primary">
            {now ? formatTime(now, true) : "--:--"}
          </p>
          <p className="mt-2 text-lg font-semibold">{now ? formatDay(now) : "Loading the date"}</p>
          <p className="mt-1 text-sm text-muted-foreground">India Standard Time</p>
          <h4 className="mb-2 mt-6 font-display font-bold">Four seasons</h4>
          <ul className="grid grid-cols-2 gap-2">
            {FOUR_SEASONS.map((item) => (
              <li
                key={item.english}
                aria-current={season?.english === item.english ? "date" : undefined}
                className="season-tile"
              >
                <span className="block text-sm font-bold">
                  {item.english} <span lang="hi">{item.hindi}</span>
                </span>
                <span className="block text-xs text-muted-foreground">{item.months}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass cap rounded-3xl p-6 pt-8">
          <h3 className="font-display text-xl font-bold">Six ritus</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Tap one to see the site in that ritu.
          </p>
          <ul className="mt-4 space-y-2">
            {RITUS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onPick(item.id)}
                  aria-pressed={shown === item.id}
                  className="season-tile flex w-full items-center gap-3 text-left"
                >
                  <span aria-hidden="true" className="w-6 text-center text-lg text-primary">
                    {item.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold">
                      {item.name} <span lang="hi">{item.hindi}</span>
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {item.english}. {item.months}
                    </span>
                  </span>
                  {ritu === item.id && <span className="now-tag">Now</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass cap rounded-3xl p-6 pt-8">
          <h3 className="font-display text-xl font-bold">Festivals and special days</h3>
          <div data-testid="today-festivals" className="mt-4">
            {festivals.length ? (
              <ul className="space-y-2">
                {festivals.map((item) => (
                  <li key={item.name} className="festival-today">
                    <span className="block text-xs font-semibold">Today</span>
                    <span className="block font-display text-xl font-extrabold">{item.name}</span>
                    {item.note && <span className="mt-1 block text-xs">{item.note}</span>}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="season-tile text-sm">
                {iso ? "No festival or special day is listed for today." : "Loading today’s days"}
              </p>
            )}
          </div>
          <h4 className="mb-2 mt-5 font-display font-bold">Coming up</h4>
          <ul className="divide-y divide-border">
            {next.map((item) => (
              <li key={item.iso} className="flex justify-between gap-3 py-2.5 text-sm">
                <span className="min-w-0">
                  <span className="block font-semibold">
                    {item.festivals.map((f) => f.name).join(", ")}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {formatListDate(item.iso)}
                    {item.festivals.some((f) => f.note) &&
                      `. ${item.festivals.find((f) => f.note)!.note}`}
                  </span>
                </span>
                <span className="shrink-0 text-xs font-semibold text-primary">
                  {item.inDays === 1 ? "Tomorrow" : `In ${item.inDays} days`}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-4 text-xs text-muted-foreground">
        Ritu months are approximate. Festival dates can differ by region and panchang.
        {iso && iso > DATED_UNTIL && " Moving festival dates for this year are not added yet."}
      </p>
    </Section>
  );
}
