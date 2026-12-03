import type { Ritu } from "@/lib/season";
import type { Pose } from "./poses";

/** How the character gets to the next place. */
export type Travel = "walk" | "run" | "jump" | "fly" | "poof";
/** What kind of place it goes to. "card" is beside a card, "perch" is on top of one. */
export type SpotKind = "floor" | "air" | "card" | "perch" | "edge";

export type Routine = {
  id: string;
  travel: Travel;
  spot: SpotKind;
  pose: Pose;
  /** How long the act lasts after arriving, in milliseconds. */
  ms: number;
  say?: string;
  /** Something the act does to the card it chose. */
  card?: "magic" | "fix";
};

export const ROUTINES: Routine[] = [
  {
    id: "magic",
    travel: "run",
    spot: "card",
    pose: "cast",
    ms: 3000,
    say: "Jadoo! ✨",
    card: "magic",
  },
  {
    id: "repair",
    travel: "jump",
    spot: "card",
    pose: "fix",
    ms: 3200,
    say: "Fixing it…",
    card: "fix",
  },
  { id: "dance", travel: "run", spot: "floor", pose: "dance", ms: 3600, say: "La la la ♪" },
  { id: "perch", travel: "jump", spot: "perch", pose: "sit", ms: 3600, say: "Nice view!" },
  { id: "flight", travel: "fly", spot: "air", pose: "fly", ms: 2600, say: "Wheee!" },
  { id: "ninja", travel: "poof", spot: "air", pose: "wink", ms: 2400, say: "Nin-nin!" },
  { id: "cheer", travel: "jump", spot: "floor", pose: "cheer", ms: 2200, say: "Yatta!" },
  { id: "peek", travel: "walk", spot: "edge", pose: "wave", ms: 2600, say: "Peek-a-boo!" },
  { id: "nap", travel: "walk", spot: "floor", pose: "sleep", ms: 4200 },
];

/** What the character calls out when it sets off, by ritu. */
export const RITU_HELLO: Record<Ritu, string> = {
  vasant: "Phool khile! 🌸",
  grishma: "So sunny! ☀️",
  varsha: "Baarish! ☔",
  sharad: "Leaf shower! 🍁",
  hemant: "Brr… frosty! ❄️",
  shishir: "So cold! ⛄",
};

/**
 * Deals routines in a shuffled order, so every act turns up before any repeats.
 * The first deal always starts with the magic trick.
 */
export function createDeck(random: () => number = Math.random) {
  let pile: Routine[] = [];
  let last = "";
  let first = true;
  return (): Routine => {
    if (!pile.length) {
      pile = [...ROUTINES];
      for (let i = pile.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [pile[i], pile[j]] = [pile[j]!, pile[i]!];
      }
      if (first) {
        pile.sort((a, b) => Number(b.id === "magic") - Number(a.id === "magic"));
        first = false;
      } else if (pile[0]!.id === last) {
        pile.push(pile.shift()!);
      }
    }
    const next = pile.shift()!;
    last = next.id;
    return next;
  };
}
