import type { Ritu } from "@/lib/season";
import { createDeck, RITU_HELLO, type SpotKind, type Travel } from "./acts";
import { workOnCard } from "./magic";
import type { Pose } from "./poses";

const READABLE = "h1,h2,h3,h4,p,a,button,summary,li,dl,dialog,input,textarea,label";
/** Time spent on the hero stage before setting off: first visit, later visits, called back. */
const HOME_FIRST = 5000;
const HOME_AGAIN = 9000;
const HOME_CALLED = 15000;
/** How long it roams before flying back to the stage, if the stage is on screen. */
const ROAM_BEFORE_HOME = 26000;
const SPEED: Record<Exclude<Travel, "poof">, number> = { walk: 150, run: 430, jump: 390, fly: 300 };

export type Hooks = {
  pose: (pose: Pose) => void;
  say: (text: string | null) => void;
  /** True while the character has left the hero stage. */
  away: (away: boolean) => void;
  ritu: () => Ritu;
};

type Spot = {
  x: number;
  y: number;
  scale?: number;
  face?: 1 | -1;
  card?: HTMLElement;
  /** For a target that moves while the character is on its way to it. */
  track?: () => Spot;
};

/**
 * Moves the character around the screen. It owns position and timing, writes them
 * straight to the element, and tells React only when the pose or words change.
 */
export function createRoamer(el: HTMLElement, reduced: boolean, hooks: Hooks) {
  let mode: "home" | "roam" | "talk" | "scroll" | "quiet" = "roam";
  let x = 0;
  let y = 0;
  let scale = 1;
  let frame = 0;
  let homing = false;
  let undo: (() => void) | null = null;
  let leftHomeAt = 0;
  let greetedAt = 0;
  let scrolledAt = 0;
  let lastScroll = window.scrollY;
  let upward = false;
  const timers = new Set<number>();
  const deck = createDeck();

  const later = (ms: number, run: () => void) => {
    const id = window.setTimeout(() => {
      timers.delete(id);
      run();
    }, ms);
    timers.add(id);
  };
  const size = () => {
    const figure = el.querySelector<HTMLElement>(".roamer-figure");
    return { w: figure?.offsetWidth || 90, h: figure?.offsetHeight || 126 };
  };
  const stage = () => document.querySelector<HTMLElement>("[data-testid=hero-character]");
  const stageSeen = () => {
    const box = stage()?.getBoundingClientRect();
    return !!box && box.bottom > box.height * 0.45 + 64 && box.top < window.innerHeight * 0.8;
  };
  const maxX = () => Math.max(4, window.innerWidth - size().w - 4);
  const floorY = () => Math.max(64, window.innerHeight - size().h - 62);
  const between = (low: number, high: number) => low + Math.random() * Math.max(0, high - low);

  const setMode = (next: typeof mode) => {
    mode = next;
    el.dataset["mode"] = next;
  };
  const face = (direction: 1 | -1) => el.style.setProperty("--face", String(direction));
  const apply = () => {
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    el.style.setProperty("--grow", scale.toFixed(3));
    el.dataset["side"] = x + size().w / 2 < window.innerWidth / 2 ? "left" : "right";
  };

  /** Drops whatever is going on: travel, timers, card magic and words. */
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    homing = false;
    timers.forEach((id) => window.clearTimeout(id));
    timers.clear();
    undo?.();
    undo = null;
    hooks.say(null);
    el.classList.remove("is-poof", "is-faded", "is-landing", "is-moving");
  };

  /** How many sample points of a spot have something to read underneath. */
  const covered = (px: number, py: number) => {
    if (typeof document.elementsFromPoint !== "function") return 0;
    const { w, h } = size();
    let count = 0;
    for (const across of [0.25, 0.5, 0.75])
      for (const down of [0.2, 0.5, 0.8])
        if (
          document
            .elementsFromPoint(px + w * across, py + h * down)
            .some((node) => !el.contains(node) && node.closest(READABLE))
        )
          count++;
    return count;
  };
  const fade = () => el.classList.toggle("is-faded", covered(x, y) > 1);
  /** The spot with the least text under it, out of a handful of random ones. */
  const clearest = (make: () => Spot, tries = 10) => {
    let best = make();
    let least = covered(best.x, best.y);
    for (let i = 1; i < tries && least > 0; i++) {
      const next = make();
      const count = covered(next.x, next.y);
      if (count < least) [best, least] = [next, count];
    }
    return best;
  };

  const floorSpot = () => clearest(() => ({ x: between(4, maxX()), y: floorY() }));
  const airSpot = () => clearest(() => ({ x: between(4, maxX()), y: between(70, floorY()) }));

  const spotFor = (kind: SpotKind): Spot => {
    const { w, h } = size();
    if (kind === "floor") return floorSpot();
    if (kind === "air") return airSpot();
    if (kind === "edge") {
      const left = Math.random() < 0.5;
      return {
        x: left ? -w * 0.28 : window.innerWidth - w * 0.72,
        y: between(window.innerHeight * 0.3, floorY()),
        face: left ? 1 : -1,
      };
    }
    const cards = [...document.querySelectorAll<HTMLElement>(".cap")].filter((card) => {
      const box = card.getBoundingClientRect();
      const top = kind === "perch" ? 64 + h * 0.8 : 70;
      return box.width > 0 && box.top > top && box.top < window.innerHeight - h * 0.6;
    });
    const card = cards[Math.floor(Math.random() * cards.length)];
    if (!card) return airSpot();
    const box = card.getBoundingClientRect();
    if (kind === "perch")
      return {
        x: Math.min(maxX(), Math.max(4, between(box.left, box.right - w))),
        y: box.top - h * 0.82,
        card,
      };
    const y = Math.min(floorY(), Math.max(70, box.top + Math.min(box.height / 2, 90) - h / 2));
    // Stand just outside the card, wand toward it; overlap its corner if there is no room.
    if (box.left >= w * 0.8) return { x: box.left - w * 0.86, y, face: 1, card };
    if (window.innerWidth - box.right >= w * 0.8)
      return { x: box.right - w * 0.14, y, face: -1, card };
    return {
      x: Math.min(maxX(), box.right - w * 0.8),
      y: Math.max(70, box.top - h * 0.6),
      face: -1,
      card,
    };
  };

  const move = (to: Spot, travel: Travel, done: () => void) => {
    const from = { x, y, scale };
    const goal = to.scale ?? 1;
    const distance = Math.hypot(to.x - from.x, to.y - from.y);
    const arrive = () => {
      frame = 0;
      const end = to.track?.() ?? to;
      x = end.x;
      y = end.y;
      scale = goal;
      apply();
      el.classList.remove("is-moving");
      done();
    };
    if (reduced || (distance < 4 && Math.abs(goal - from.scale) < 0.05)) return arrive();
    if (travel === "poof") {
      el.classList.add("is-poof");
      later(320, () => {
        el.classList.remove("is-poof");
        arrive();
      });
      return;
    }
    if (Math.abs(to.x - from.x) > 4) face(to.x > from.x ? 1 : -1);
    hooks.pose(travel);
    el.classList.add("is-moving");
    const ms = Math.min(2600, Math.max(450, (distance / SPEED[travel]) * 1000));
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / ms));
      const eased = travel === "walk" ? t : (1 - Math.cos(Math.PI * t)) / 2;
      const lift =
        travel === "jump"
          ? Math.sin(Math.PI * t) * Math.min(150, 60 + distance * 0.2)
          : travel === "fly"
            ? Math.sin(Math.PI * t) * 55 + Math.sin(t * Math.PI * 4) * 9
            : 0;
      const end = to.track?.() ?? to;
      x = from.x + (end.x - from.x) * eased;
      y = from.y + (end.y - from.y) * eased - lift;
      scale = from.scale + (goal - from.scale) * eased;
      apply();
      if (t < 1) frame = requestAnimationFrame(step);
      else {
        if (travel === "jump") {
          el.classList.add("is-landing");
          later(320, () => el.classList.remove("is-landing"));
        }
        arrive();
      }
    };
    frame = requestAnimationFrame(step);
  };

  const act = () => {
    if (mode !== "roam") return;
    if (document.hidden || document.querySelector("dialog[open]")) return later(1500, act);
    if (stageSeen() && window.scrollY < 80 && performance.now() - leftHomeAt > ROAM_BEFORE_HOME)
      return flyHome(HOME_AGAIN);
    const routine = deck();
    const spot = spotFor(routine.spot);
    el.classList.remove("is-faded");
    move(spot, routine.travel, () => {
      const middle = x + size().w / 2 < window.innerWidth / 2;
      // Letters in the sleep and surprise art must never be mirrored.
      face(routine.pose === "sleep" ? 1 : (spot.face ?? (middle ? 1 : -1)));
      hooks.pose(routine.pose);
      hooks.say(routine.say ?? null);
      if (routine.card && spot.card) {
        const { w, h } = size();
        const hand = { x: x + w * ((spot.face ?? 1) > 0 ? 0.86 : 0.14), y: y + h * 0.33 };
        undo = workOnCard(routine.card, spot.card, hand, hooks.ritu());
        if (routine.card === "fix") later(2200, () => hooks.say("Fixed! ✓"));
      } else if (routine.spot !== "edge") fade();
      later(routine.ms + (routine.card === "fix" ? 600 : 0), () => {
        undo?.();
        undo = null;
        hooks.say(null);
        hooks.pose("idle");
        later(450, act);
      });
    });
  };

  /** Sits on the hero stage as the big character there, then sets off again. */
  const goHome = (stay: number) => {
    stop();
    setMode("home");
    el.classList.add("is-home");
    hooks.away(false);
    if (!reduced) later(stay, depart);
  };

  const stageSpot = (): Spot => {
    const box = stage()!.getBoundingClientRect();
    const { w, h } = size();
    return {
      x: box.left + box.width / 2 - w / 2,
      y: box.top + box.height / 2 - h / 2,
      scale: box.height / h,
    };
  };

  const flyHome = (stay: number) => {
    if (!stage()) return;
    stop();
    setMode("roam");
    hooks.say("Home time!");
    homing = true;
    move({ ...stageSpot(), track: stageSpot }, "fly", () => goHome(stay));
  };

  const leaveHome = () => {
    el.classList.remove("is-home");
    leftHomeAt = performance.now();
    hooks.away(true);
  };

  function depart() {
    if (mode !== "home") return;
    if (!stageSeen() || document.hidden) return later(1500, depart);
    const from = stageSpot();
    x = from.x;
    y = from.y;
    scale = from.scale ?? 1;
    apply();
    leaveHome();
    setMode("roam");
    hooks.say(RITU_HELLO[hooks.ritu()]);
    move(airSpot(), "fly", () => {
      hooks.pose("wink");
      later(1800, act);
    });
  }

  /** Appears from below the screen, for when the stage is not in view. */
  const enter = () => {
    leaveHome();
    x = between(4, maxX());
    y = window.innerHeight;
    scale = 1;
    apply();
  };

  /** Reduced motion: stand quietly in the corner, or stay on the stage. */
  const stand = () => {
    if (stageSeen()) return goHome(0);
    leaveHome();
    setMode("roam");
    x = 8;
    y = floorY();
    scale = 1;
    face(1);
    apply();
    hooks.pose("idle");
    fade();
  };

  /** While the page scrolls the character runs along below, or floats on the way up. */
  const follow = () => {
    let last = performance.now();
    const step = (now: number) => {
      const elapsed = Math.min(100, Math.max(0, now - last));
      last = now;
      const most = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / most));
      // Stays on the left edge and slides down it as the page is read, like a bookmark.
      const goalX = 8;
      const goalY = 70 + (floorY() - 70) * progress - (upward ? 40 : 0);
      const ease = 1 - Math.pow(0.92, elapsed / 16.7);
      const dx = goalX - x;
      x += dx * ease;
      y += (goalY - y) * ease;
      scale += (1 - scale) * ease;
      if (Math.abs(dx) > 2) face(dx > 0 ? 1 : -1);
      apply();
      const still = now - scrolledAt > 450;
      if (still && Math.abs(dx) < 1.5 && Math.abs(goalY - y) < 1.5) {
        frame = 0;
        el.classList.remove("is-moving");
        setMode("roam");
        hooks.pose("idle");
        fade();
        later(1500, act);
        return;
      }
      hooks.pose(upward ? "fly" : Math.abs(goalY - y) > 40 ? "run" : "walk");
      frame = requestAnimationFrame(step);
    };
    el.classList.add("is-moving");
    frame = requestAnimationFrame(step);
  };

  const onScroll = () => {
    const now = window.scrollY;
    const most = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    document.documentElement.style.setProperty(
      "--read",
      Math.min(1, Math.max(0, now / most)).toFixed(3),
    );
    // Phones scroll the page to show the field being typed in; stay seated.
    if (mode === "quiet") return;
    if (now !== lastScroll) upward = now < lastScroll;
    lastScroll = now;
    scrolledAt = performance.now();
    if (mode === "talk") return;
    if (reduced) {
      if (stageSeen() !== (mode === "home")) stand();
      return;
    }
    // A little scrolling does not cancel the flight back to a stage still in view.
    if (homing && stageSeen()) return;
    if (mode === "home") {
      if (stageSeen()) return;
      stop();
      enter();
    } else if (mode === "scroll") return;
    else stop();
    setMode("scroll");
    follow();
  };

  const talkSpot = (): Spot => ({
    x: window.innerWidth < 640 ? 2 : 14,
    y: window.innerWidth < 640 ? window.innerHeight - size().h - 8 : floorY(),
  });

  /** Walks to the speaking corner and holds the pose while the speech bubble is open. */
  const talk = (pose: Pose) => {
    stop();
    if (mode === "home") {
      if (stageSeen()) {
        const from = stageSpot();
        x = from.x;
        y = from.y;
        scale = from.scale ?? 1;
        apply();
        leaveHome();
      } else enter();
    }
    setMode("talk");
    move(talkSpot(), "run", () => {
      face(1);
      hooks.pose(pose);
    });
  };

  // Sits quietly out of the way while someone is typing.
  const typing = (target: EventTarget | null) =>
    target instanceof Element && target.matches("input,textarea,select");
  const quiet = () => {
    stop();
    setMode("quiet");
    move({ x: 4, y: floorY() }, "walk", () => {
      face(1);
      hooks.pose("sit");
      el.classList.add("is-faded");
    });
  };

  const hush = () => {
    if (mode !== "talk") return;
    if (typing(document.activeElement)) return quiet();
    stop();
    if (reduced) return stand();
    setMode("roam");
    hooks.pose("idle");
    later(1200, act);
  };

  const tap = () => {
    if (mode === "talk" || mode === "home") return;
    stop();
    setMode("roam");
    face(1);
    if (reduced) {
      hooks.pose("wave");
      hooks.say("Hi!");
      later(1600, () => {
        hooks.say(null);
        hooks.pose("idle");
      });
      return;
    }
    hooks.pose("surprise");
    hooks.say("Eep!");
    later(750, () => {
      hooks.say(null);
      move(airSpot(), "poof", () => {
        hooks.pose("cheer");
        later(1100, act);
      });
    });
  };

  const recall = () => {
    if (mode === "talk" || mode === "home" || !stageSeen()) return;
    if (reduced) return goHome(0);
    flyHome(HOME_CALLED);
  };

  const onPointer = (event: PointerEvent) => {
    if (reduced || mode !== "roam" || frame || event.pointerType !== "mouse") return;
    const { w, h } = size();
    const near = Math.hypot(event.clientX - x - w / 2, event.clientY - y - h / 2) < w;
    if (!near || performance.now() - greetedAt < 9000) return;
    greetedAt = performance.now();
    stop();
    hooks.pose("wave");
    hooks.say("Hi!");
    later(1700, () => {
      hooks.say(null);
      act();
    });
  };

  const onFocus = (event: FocusEvent) => {
    if (typing(event.target) && mode !== "talk" && mode !== "home") quiet();
  };
  const onBlur = (event: FocusEvent) => {
    if (!typing(event.target) || mode !== "quiet") return;
    later(1200, () => {
      if (mode !== "quiet" || typing(document.activeElement)) return;
      setMode("roam");
      if (reduced) stand();
      else act();
    });
  };

  const onResize = () => {
    if (mode === "home") return;
    const spot =
      mode === "talk" ? talkSpot() : { x: Math.min(x, maxX()), y: Math.min(y, floorY()) };
    if (frame && mode !== "scroll") return;
    x = spot.x;
    y = spot.y;
    apply();
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize);
  window.addEventListener("pointermove", onPointer, { passive: true });
  document.addEventListener("focusin", onFocus);
  document.addEventListener("focusout", onBlur);

  if (stageSeen()) goHome(HOME_FIRST);
  else if (reduced) stand();
  else {
    enter();
    setMode("roam");
    move(floorSpot(), "jump", () => {
      hooks.pose("wave");
      later(1400, act);
    });
  }

  return {
    talk,
    hush,
    tap,
    recall,
    destroy() {
      stop();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("focusout", onBlur);
      document.documentElement.style.removeProperty("--read");
      hooks.away(false);
    },
  };
}
