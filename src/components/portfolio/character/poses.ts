export type Pose =
  | "idle"
  | "walk"
  | "run"
  | "jump"
  | "fly"
  | "cast"
  | "fix"
  | "dance"
  | "sit"
  | "sleep"
  | "wave"
  | "wink"
  | "surprise"
  | "cheer"
  | "point";

export type Point = [number, number];
export type HandShape = "open" | "fist" | "peace" | "point";
/** A limb from the body: the bend (curve handle), the end, and for arms the hand. */
export type Limb = { bend: Point; end: Point; hand?: HandShape };
export type Face = "open" | "happy" | "wink" | "surprised" | "asleep" | "focus";

export const SHOULDERS: Record<"left" | "right", Point> = { left: [101, 189], right: [139, 189] };
export const HIPS: Record<"left" | "right", Point> = { left: [108, 242], right: [132, 242] };

type Body = { arms: [Limb, Limb]; legs: [Limb, Limb]; face: Face };

const arm = (bx: number, by: number, x: number, y: number, hand: HandShape = "open"): Limb => ({
  bend: [bx, by],
  end: [x, y],
  hand,
});
const leg = (bx: number, by: number, x: number, y: number): Limb => ({
  bend: [bx, by],
  end: [x, y],
});

const restLeft = arm(80, 206, 78, 232);
const restRight = arm(160, 206, 162, 232);
const standing: [Limb, Limb] = [leg(105, 276, 105, 306), leg(135, 276, 135, 306)];
const wide: [Limb, Limb] = [leg(97, 272, 91, 306), leg(143, 272, 149, 306)];
const seated: [Limb, Limb] = [leg(72, 252, 88, 288), leg(168, 252, 152, 288)];

export const POSES: Record<Pose, Body> = {
  idle: { arms: [restLeft, restRight], legs: standing, face: "open" },
  walk: {
    arms: [arm(82, 208, 84, 230, "fist"), arm(158, 208, 156, 230, "fist")],
    legs: standing,
    face: "open",
  },
  run: {
    arms: [arm(70, 206, 90, 218, "fist"), arm(170, 206, 168, 182, "fist")],
    legs: standing,
    face: "focus",
  },
  jump: {
    arms: [arm(70, 188, 56, 154), arm(170, 188, 184, 154)],
    legs: [leg(80, 266, 100, 284), leg(162, 262, 146, 292)],
    face: "happy",
  },
  fly: {
    arms: [arm(74, 200, 46, 184), arm(166, 200, 196, 182)],
    legs: [leg(104, 284, 80, 292), leg(138, 280, 116, 304)],
    face: "happy",
  },
  cast: {
    arms: [arm(76, 212, 98, 214, "fist"), arm(172, 196, 184, 162, "fist")],
    legs: wide,
    face: "focus",
  },
  fix: {
    arms: [arm(76, 214, 100, 228, "fist"), arm(170, 220, 182, 194, "fist")],
    legs: wide,
    face: "wink",
  },
  dance: {
    arms: [arm(66, 192, 52, 160), arm(166, 216, 188, 226)],
    legs: [leg(96, 272, 96, 306), leg(158, 266, 162, 296)],
    face: "happy",
  },
  sit: {
    arms: [arm(80, 222, 100, 240), arm(160, 222, 140, 240)],
    legs: seated,
    face: "open",
  },
  sleep: {
    arms: [arm(82, 224, 106, 238), arm(158, 224, 134, 238)],
    legs: seated,
    face: "asleep",
  },
  wave: { arms: [restLeft, arm(180, 194, 188, 146)], legs: standing, face: "happy" },
  wink: {
    arms: [arm(66, 212, 94, 232, "fist"), arm(184, 214, 182, 164, "peace")],
    legs: standing,
    face: "wink",
  },
  surprise: {
    arms: [arm(66, 204, 52, 174), arm(174, 204, 188, 174)],
    legs: wide,
    face: "surprised",
  },
  cheer: {
    arms: [arm(58, 184, 56, 132, "fist"), arm(182, 184, 184, 132, "fist")],
    legs: wide,
    face: "happy",
  },
  point: {
    arms: [restLeft, arm(172, 204, 202, 176, "point")],
    legs: standing,
    face: "open",
  },
};

/** Poses in which one hand is free to hold the monsoon umbrella. */
export const UMBRELLA_POSES: Pose[] = ["idle", "walk", "fly", "wave", "wink", "point"];
export const UMBRELLA_ARM: Limb = arm(74, 214, 68, 196, "fist");

/** Outline of a limb that tapers from the body to its end, curving through the bend. */
export function taper(from: Point, bend: Point, to: Point, wide: number, narrow: number) {
  const side = (a: Point, b: Point, width: number): Point => {
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [(-(b[1] - a[1]) / length) * (width / 2), ((b[0] - a[0]) / length) * (width / 2)];
  };
  const a = side(from, bend, wide);
  const m = side(from, to, (wide + narrow) / 2);
  const b = side(bend, to, narrow);
  const at = (p: Point, o: Point, sign: 1 | -1) =>
    `${(p[0] + o[0] * sign).toFixed(1)} ${(p[1] + o[1] * sign).toFixed(1)}`;
  return `M${at(from, a, 1)}Q${at(bend, m, 1)} ${at(to, b, 1)}L${at(to, b, -1)}Q${at(bend, m, -1)} ${at(from, a, -1)}Z`;
}
