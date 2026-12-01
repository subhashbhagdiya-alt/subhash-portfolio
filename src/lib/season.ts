export type Season = "spring" | "summer" | "autumn" | "winter" | "rain" | "vasant" | "grishma" | "varsha" | "sharad" | "hemant" | "shishir";
export type SeasonChoice = Season | "auto";
export type SeasonStyle = "spring" | "summer" | "autumn" | "rain" | "winter";

export const SEASON_IDS: Season[] = [
  "spring", "summer", "autumn", "winter",
  "rain", "vasant", "grishma", "varsha", "sharad", "hemant", "shishir",
];

/** Indian six-ritu calendar: month is 0-11. */
export function seasonForMonth(month: number): Season {
  if (month === 1 || month === 2) return "vasant";
  if (month === 3 || month === 4) return "grishma";
  if (month === 5 || month === 6) return "varsha";
  if (month === 7 || month === 8) return "sharad";
  if (month === 9 || month === 10) return "hemant";
  return "shishir";
}

/** Maps each Indian ritu and western season onto the shared visual/animation family. */
export function seasonStyle(season: Season): SeasonStyle {
  switch (season) {
    case "spring":
    case "vasant": return "spring";
    case "summer":
    case "grishma": return "summer";
    case "autumn":
    case "sharad": return "autumn";
    case "rain":
    case "varsha": return "rain";
    case "winter":
    case "hemant":
    case "shishir": return "winter";
  }
}
