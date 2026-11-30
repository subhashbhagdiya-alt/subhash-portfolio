import type { Ritu } from "@/lib/season";

export const SKIN = "#ffdcc2";

export type Clothes = {
  coat: string;
  trim: string;
  longSleeve: boolean;
  hand: string;
  trousers: string;
  shorts: boolean;
  shoe: string;
  sole: string;
  /** Colour of the long ribbon or muffler that flutters behind. */
  scarf: string;
};

export const CLOTHES: Record<Ritu, Clothes> = {
  vasant: {
    coat: "#ffd23f",
    trim: "#e8558f",
    longSleeve: false,
    hand: SKIN,
    trousers: "#f7f0e4",
    shorts: false,
    shoe: "#e8609a",
    sole: "#fff8ee",
    scarf: "#ff8fbb",
  },
  grishma: {
    coat: "#fff6e6",
    trim: "#ff7a59",
    longSleeve: false,
    hand: SKIN,
    trousers: "#2d84a6",
    shorts: true,
    shoe: "#ff7a59",
    sole: "#fff8ee",
    scarf: "#ff7a59",
  },
  varsha: {
    coat: "#ffcb3d",
    trim: "#a97c13",
    longSleeve: true,
    hand: SKIN,
    trousers: "#27465e",
    shorts: false,
    shoe: "#22928c",
    sole: "#125955",
    scarf: "#34b6c9",
  },
  sharad: {
    coat: "#cf5f2c",
    trim: "#ffd27a",
    longSleeve: true,
    hand: SKIN,
    trousers: "#3d3a5c",
    shorts: false,
    shoe: "#7a4a30",
    sole: "#f3e3cf",
    scarf: "#a8322f",
  },
  hemant: {
    coat: "#2b8274",
    trim: "#f3ead9",
    longSleeve: true,
    hand: SKIN,
    trousers: "#33324f",
    shorts: false,
    shoe: "#8a5636",
    sole: "#f3ead9",
    scarf: "#f0b02e",
  },
  shishir: {
    coat: "#3f5fa6",
    trim: "#eef4ff",
    longSleeve: true,
    hand: "#e84d5b",
    trousers: "#252d4b",
    shorts: false,
    shoe: "#6a4334",
    sole: "#e9eefb",
    scarf: "#e4435a",
  },
};
