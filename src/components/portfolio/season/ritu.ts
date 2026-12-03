import type { FourSeason, Ritu } from "@/lib/season";
import type { Mood } from "../calendar/festivals";
import { createEffect, type Effect } from "./effects";

type Ctx = CanvasRenderingContext2D;

const TAU = Math.PI * 2;
const rand = (min: number, max: number) => min + Math.random() * (max - min);
const pick = <T>(items: T[]) => items[Math.floor(Math.random() * items.length)]!;
const times = <T>(count: number, make: (index: number) => T) =>
  Array.from({ length: Math.max(1, Math.round(count)) }, (_, i) => make(i));
const sizeScale = (width: number, height: number) =>
  Math.min(1.4, Math.max(0.45, (width * height) / (1280 * 800)));

type Drift = {
  colors: string[];
  shape: "petal" | "leaf";
  count: number;
  glow: string;
  glows: number;
  butterflies: number;
  kites: number;
};

/** Falling petals or leaves, floating specks of light, butterflies and kites. */
function drift(config: Drift, width: number, height: number, small: boolean): Effect {
  const scale = sizeScale(width, height) * (small ? 0.45 : 1);
  const leaf = (initial: boolean) => ({
    x: rand(-40, width),
    y: initial ? rand(0, height) : rand(-90, -20),
    size: rand(5, 13),
    speed: rand(0.4, 1.15),
    phase: rand(0, TAU),
    spin: rand(0, TAU),
    color: pick(config.colors),
  });
  const speck = (initial: boolean) => ({
    x: rand(0, width),
    y: initial ? rand(0, height) : height + 12,
    size: rand(1.5, 3.5),
    speed: rand(0.12, 0.45),
    phase: rand(0, TAU),
  });
  const leaves = times(config.count * scale, () => leaf(true));
  const near = times(small ? 2 : 5, () => leaf(true));
  const specks = times(config.glows * scale, () => speck(true));
  const butterflies = Array.from({ length: config.butterflies }, (_, i) => ({
    x: rand(0, width),
    base: height * rand(0.25, 0.75),
    speed: rand(0.35, 0.75) * (i % 2 ? -1 : 1),
    phase: rand(0, TAU),
    color: pick(["#ffd23f", "#ff8fab", "#b99bff", "#ffa552"]),
  }));
  const kites = Array.from({ length: config.kites }, (_, i) => ({
    x: width * ((i + 0.6) / (config.kites + 0.4)),
    y: height * rand(0.12, 0.34),
    size: rand(14, 24),
    phase: rand(0, TAU),
    colors: pick([
      ["#ff5d73", "#ffd23f"],
      ["#38c6d9", "#ff8fab"],
      ["#9b6bff", "#7be07b"],
    ]),
  }));

  const drawLeaf = (ctx: Ctx, p: ReturnType<typeof leaf>, alpha: number, grow: number) => {
    const s = p.size * grow;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.spin);
    // Squashing the width makes it appear to turn over as it falls.
    ctx.scale(Math.cos(p.phase * 2) * 0.65 + 0.35 || 0.1, 1);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    if (config.shape === "petal") {
      ctx.moveTo(0, s);
      ctx.bezierCurveTo(s, s * 0.2, s * 0.7, -s, 0, -s * 0.45);
      ctx.bezierCurveTo(-s * 0.7, -s, -s, s * 0.2, 0, s);
    } else {
      // A pointed leaf with jagged sides.
      const points = [0, -1.2, 0.35, -0.55, 1, -0.6, 0.65, 0, 1, 0.35, 0.3, 0.45, 0, 1];
      for (let i = 0; i < points.length; i += 2) ctx.lineTo(points[i]! * s, points[i + 1]! * s);
      for (let i = points.length - 4; i > 0; i -= 2)
        ctx.lineTo(-points[i]! * s, points[i + 1]! * s);
    }
    ctx.fill();
    ctx.restore();
  };

  return ({ back, front, dt, wind }) => {
    back.fillStyle = config.glow;
    for (const p of specks) {
      p.phase += 0.022 * dt;
      p.y -= p.speed * dt;
      p.x += (Math.sin(p.phase) * 0.4 + wind) * dt;
      const alpha = Math.max(0.05, 0.4 + Math.sin(p.phase * 1.7) * 0.4);
      for (const [grow, strength] of [
        [3.5, 0.2],
        [1, 1],
      ] as const) {
        back.globalAlpha = alpha * strength;
        back.beginPath();
        back.arc(p.x, p.y, p.size * grow, 0, TAU);
        back.fill();
      }
      if (p.y < -15) Object.assign(p, speck(false));
    }

    for (const k of kites) {
      k.phase += 0.014 * dt;
      const x = k.x + Math.sin(k.phase) * 34 + wind * 40;
      const y = k.y + Math.sin(k.phase * 1.7) * 16;
      const s = k.size;
      back.globalAlpha = 0.9;
      back.strokeStyle = "rgba(255,240,220,0.35)";
      back.lineWidth = 1;
      back.beginPath();
      back.moveTo(x, y + s);
      for (let i = 1; i <= 8; i++)
        back.lineTo(x - i * 7 + Math.sin(k.phase * 5 + i) * 6, y + s + i * 15);
      back.stroke();
      for (const [side, color] of [
        [-1, k.colors[0]!],
        [1, k.colors[1]!],
      ] as const) {
        back.fillStyle = color;
        back.beginPath();
        back.moveTo(x, y - s);
        back.lineTo(x + side * s * 0.82, y);
        back.lineTo(x, y + s);
        back.fill();
      }
    }

    const fall = (p: ReturnType<typeof leaf>, boost: number) => {
      p.phase += 0.018 * dt;
      p.spin += 0.014 * dt;
      p.y += p.speed * boost * dt;
      p.x += (Math.sin(p.phase) * 1.2 + 0.4 + wind * 2) * dt;
      if (p.y > height + 30 || p.x > width + 60) Object.assign(p, leaf(false));
    };
    for (const p of leaves) {
      fall(p, 1);
      drawLeaf(back, p, 0.82, 1);
    }

    for (const b of butterflies) {
      b.phase += 0.02 * dt;
      b.x += b.speed * dt;
      if (b.x > width + 30) b.x = -30;
      if (b.x < -30) b.x = width + 30;
      const y = b.base + Math.sin(b.phase) * 46 + Math.sin(b.phase * 3.1) * 12;
      const flap = 0.25 + Math.abs(Math.sin(b.phase * 11)) * 0.75;
      back.globalAlpha = 0.9;
      back.fillStyle = b.color;
      for (const side of [-1, 1]) {
        back.beginPath();
        back.ellipse(b.x + side * 6 * flap, y - 4, 7 * flap, 7.5, side * 0.5, 0, TAU);
        back.ellipse(b.x + side * 4.5 * flap, y + 5, 5 * flap, 4.5, side * -0.5, 0, TAU);
        back.fill();
      }
      back.fillStyle = "#3a2418";
      back.fillRect(b.x - 1, y - 8, 2, 16);
    }
    back.globalAlpha = 1;

    if (!front) return;
    for (const p of near) {
      fall(p, 1.6);
      drawLeaf(front, p, 0.45, 1.5);
    }
    front.globalAlpha = 1;
  };
}

/** Early winter: drifting mist, glittering frost and a few small flakes. */
function frost(width: number, height: number, small: boolean): Effect {
  const scale = sizeScale(width, height) * (small ? 0.5 : 1);
  const banks = times(small ? 4 : 7, (i) => ({
    x: rand(-width * 0.2, width),
    y: height * (0.55 + ((i % 4) / 4) * 0.45),
    rx: rand(width * 0.25, width * 0.55),
    speed: rand(0.12, 0.4) * (i % 2 ? -1 : 1),
  }));
  const glints = times(55 * scale, () => ({
    x: rand(0, width),
    y: rand(0, height),
    size: rand(2, 6),
    phase: rand(0, TAU),
  }));
  const flakes = times(60 * scale, () => ({
    x: rand(0, width),
    y: rand(0, height),
    size: rand(0.8, 2.4),
    speed: rand(0.2, 0.7),
    phase: rand(0, TAU),
  }));

  return ({ back, dt, wind }) => {
    for (const bank of banks) {
      bank.x += (bank.speed + wind) * dt;
      if (bank.x > width + bank.rx) bank.x = -bank.rx;
      if (bank.x < -bank.rx) bank.x = width + bank.rx;
      back.save();
      back.translate(bank.x, bank.y);
      back.scale(1, 0.22);
      const fill = back.createRadialGradient(0, 0, 0, 0, 0, bank.rx);
      fill.addColorStop(0, "rgba(205,228,240,0.16)");
      fill.addColorStop(1, "rgba(205,228,240,0)");
      back.fillStyle = fill;
      back.fillRect(-bank.rx, -bank.rx, bank.rx * 2, bank.rx * 2);
      back.restore();
    }
    back.strokeStyle = "#eafaff";
    back.lineWidth = 1;
    for (const g of glints) {
      g.phase += 0.03 * dt;
      const shine = Math.max(0, Math.sin(g.phase));
      back.globalAlpha = 0.1 + shine * 0.8;
      const s = g.size * (0.5 + shine * 0.5);
      back.beginPath();
      back.moveTo(g.x - s, g.y);
      back.lineTo(g.x + s, g.y);
      back.moveTo(g.x, g.y - s);
      back.lineTo(g.x, g.y + s);
      back.stroke();
    }
    back.fillStyle = "#ffffff";
    back.globalAlpha = 0.7;
    for (const p of flakes) {
      p.phase += 0.01 * dt;
      p.y += p.speed * dt;
      p.x += (Math.sin(p.phase) * 0.4 + wind * 1.5) * dt;
      if (p.y > height + 5) Object.assign(p, { y: -5, x: rand(0, width) });
      back.beginPath();
      back.arc(p.x, p.y, p.size, 0, TAU);
      back.fill();
    }
    back.globalAlpha = 1;
  };
}

const PALETTES: Record<Mood, string[]> = {
  lights: ["#ffd15c", "#ff7a59", "#ff5d9e", "#9ee6ff"],
  colors: ["#ff4f9a", "#35d07f", "#38a8ff", "#ffd23f", "#a66bff"],
  tricolor: ["#ff9933", "#ffffff", "#2fbf4a"],
};

/** Bursts of sparks in festival colours, every few seconds. */
function celebration(mood: Mood, width: number, height: number): Effect {
  const sparks: { x: number; y: number; vx: number; vy: number; life: number; color: string }[] =
    [];
  let next = 0;
  return ({ back, dt, now }) => {
    if (dt > 0 && now > next) {
      next = now + rand(1400, 3200);
      const x = rand(width * 0.1, width * 0.9);
      const y = rand(height * 0.12, height * 0.5);
      const color = pick(PALETTES[mood]);
      for (let i = 0; i < 34; i++) {
        const angle = (i / 34) * TAU;
        const force = rand(1.2, 3.6);
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * force,
          vy: Math.sin(angle) * force,
          life: 1,
          color,
        });
      }
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i]!;
      s.life -= 0.013 * dt;
      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      s.vx *= 0.97;
      s.vy = s.vy * 0.97 + 0.035 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      back.globalAlpha = s.life;
      back.fillStyle = s.color;
      back.beginPath();
      back.arc(s.x, s.y, 1 + s.life * 1.8, 0, TAU);
      back.fill();
    }
    back.globalAlpha = 1;
  };
}

function weather(ritu: Ritu, width: number, height: number, small: boolean): Effect {
  switch (ritu) {
    case "vasant":
      return drift(
        {
          colors: ["#ff9ec4", "#ffc2d9", "#ffd23f", "#fff0f5"],
          shape: "petal",
          count: 38,
          glow: "#fff0a8",
          glows: 26,
          butterflies: small ? 3 : 6,
          kites: small ? 2 : 3,
        },
        width,
        height,
        small,
      );
    case "sharad":
      return drift(
        {
          colors: ["#ff8a3d", "#e8582c", "#f5b940", "#b8452a"],
          shape: "leaf",
          count: 34,
          glow: "#d8ff8f",
          glows: 34,
          butterflies: 0,
          kites: 0,
        },
        width,
        height,
        small,
      );
    case "hemant":
      return frost(width, height, small);
    case "grishma":
      return createEffect("summer", width, height, small);
    case "varsha":
      return createEffect("rain", width, height, small);
    case "shishir":
      return createEffect("winter", width, height, small);
  }
}

/**
 * The four-season layer that plays together with the ritu: blossom in spring, glow in
 * summer, falling leaves in autumn and snow in winter. It is skipped when the ritu
 * already draws the very same thing.
 */
function seasonLayer(
  season: FourSeason,
  ritu: Ritu,
  width: number,
  height: number,
  small: boolean,
) {
  const light = { glow: "#fff0a8", glows: 0, kites: 0 };
  switch (season) {
    case "Spring":
      if (ritu === "vasant") return null;
      return drift(
        {
          ...light,
          colors: ["#ffc2d9", "#fff0f5", "#ff9ec4"],
          shape: "petal",
          count: 16,
          butterflies: small ? 1 : 3,
        },
        width,
        height,
        small,
      );
    case "Summer":
      return ritu === "grishma" ? null : createEffect("summer", width, height, small);
    case "Autumn":
      if (ritu === "sharad") return null;
      return drift(
        {
          ...light,
          colors: ["#ff8a3d", "#f5b940", "#b8452a"],
          shape: "leaf",
          count: 16,
          butterflies: 0,
        },
        width,
        height,
        small,
      );
    case "Winter":
      return ritu === "shishir" ? null : createEffect("winter", width, height, small);
  }
}

export function createRituEffect(
  ritu: Ritu,
  width: number,
  height: number,
  small: boolean,
  mood?: Mood,
  season?: FourSeason,
): Effect {
  const layers: Effect[] = [weather(ritu, width, height, small)];
  const extra = season ? seasonLayer(season, ritu, width, height, small) : null;
  if (extra) layers.push(extra);
  if (mood) layers.push(celebration(mood, width, height));
  if (layers.length === 1) return layers[0]!;
  return (frame) => {
    for (const layer of layers) layer(frame);
  };
}
