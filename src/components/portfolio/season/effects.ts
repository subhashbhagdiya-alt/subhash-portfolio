import type { Season } from "@/lib/season";

type Ctx = CanvasRenderingContext2D;

export type Frame = {
  back: Ctx;
  /** Near layer drawn above the page. Missing when motion is reduced. */
  front: Ctx | null;
  width: number;
  height: number;
  /** Elapsed time in 60fps frames; 0 draws a still picture. */
  dt: number;
  now: number;
  /** Sideways push from the pointer and scrolling, roughly -1 to 1. */
  wind: number;
};

export type Effect = (frame: Frame) => void;

const TAU = Math.PI * 2;
const rand = (min: number, max: number) => min + Math.random() * (max - min);
const times = <T>(count: number, make: (index: number) => T) =>
  Array.from({ length: Math.max(1, Math.round(count)) }, (_, i) => make(i));

/** Draws something once into an offscreen canvas, so each frame only copies pixels. */
function sprite(size: number, paint: (ctx: Ctx) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) paint(ctx);
  return canvas;
}

function softDot(color: string, edge: string) {
  return sprite(64, (ctx) => {
    const fill = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    fill.addColorStop(0, color);
    fill.addColorStop(0.35, color);
    fill.addColorStop(1, edge);
    ctx.fillStyle = fill;
    ctx.fillRect(0, 0, 64, 64);
  });
}

/** A six-armed snow crystal. */
function crystal() {
  return sprite(96, (ctx) => {
    ctx.translate(48, 48);
    ctx.strokeStyle = "#eef6ff";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    for (let arm = 0; arm < 6; arm++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -42);
      for (const [at, reach] of [
        [-18, 12],
        [-30, 9],
      ] as const) {
        ctx.moveTo(0, at);
        ctx.lineTo(-reach, at - reach);
        ctx.moveTo(0, at);
        ctx.lineTo(reach, at - reach);
      }
      ctx.stroke();
      ctx.rotate(TAU / 6);
    }
  });
}

/** Falling snow in three depths, with a drift that slowly piles up along the bottom. */
function snow(width: number, height: number, small: boolean): Effect {
  const scale = Math.min(1.5, Math.max(0.4, (width * height) / (1280 * 800)));
  const dot = softDot("rgba(255,255,255,0.95)", "rgba(255,255,255,0)");
  const flake = crystal();
  const make = (initial: boolean) => {
    const depth = Math.random();
    return {
      x: rand(-40, width + 40),
      y: initial ? rand(0, height) : rand(-60, -10),
      depth,
      size: 2 + depth * depth * 7,
      speed: 0.35 + depth * 1.15,
      phase: rand(0, TAU),
    };
  };
  const flakes = times((small ? 90 : 190) * scale, () => make(true));
  const crystals = times((small ? 9 : 20) * scale, () => ({ ...make(true), spin: rand(0, TAU) }));
  const near = times(small ? 4 : 9, () => make(true));

  const step = 8;
  const limit = small ? 20 : 34;
  const pile = times(Math.ceil(width / step) + 2, (i) => 6 + Math.sin(i / 9) * 3);
  const land = (x: number) => {
    const i = Math.round(x / step);
    for (let o = -2; o <= 2; o++) {
      const at = i + o;
      const value = pile[at];
      if (value !== undefined && value < limit) pile[at] = value + 0.35 / (1 + Math.abs(o));
    }
  };

  return ({ back, front, dt, wind }) => {
    const fall = (p: ReturnType<typeof make>, boost: number) => {
      p.phase += 0.012 * dt;
      p.y += p.speed * boost * dt;
      p.x += (Math.sin(p.phase) * 0.55 + wind * (0.6 + p.depth * 2)) * dt;
      if (p.x > width + 50) p.x = -40;
      if (p.x < -50) p.x = width + 40;
    };
    for (const p of flakes) {
      fall(p, 1);
      back.globalAlpha = 0.35 + p.depth * 0.6;
      back.drawImage(dot, p.x - p.size, p.y - p.size, p.size * 2, p.size * 2);
      const i = Math.round(p.x / step);
      if (p.y > height - (pile[i] ?? 0)) {
        land(p.x);
        Object.assign(p, make(false));
      }
    }
    for (const p of crystals) {
      fall(p, 0.75);
      p.spin += 0.006 * dt;
      const size = 10 + p.depth * 18;
      back.save();
      back.translate(p.x, p.y);
      back.rotate(p.spin);
      back.globalAlpha = 0.45 + p.depth * 0.45;
      back.drawImage(flake, -size / 2, -size / 2, size, size);
      back.restore();
      if (p.y > height + 20) Object.assign(p, make(false));
    }

    // The drift, with a shaded lower layer so it reads as depth.
    back.globalAlpha = 1;
    for (const [lift, color] of [
      [7, "rgba(170,196,236,0.55)"],
      [0, "rgba(236,244,255,0.92)"],
    ] as const) {
      back.fillStyle = color;
      back.beginPath();
      back.moveTo(0, height);
      pile.forEach((value, i) =>
        back.lineTo(i * step, height - value - lift * (0.6 + Math.sin(i / 13) * 0.4)),
      );
      back.lineTo(width + step, height);
      back.fill();
    }

    if (!front) return;
    for (const p of near) {
      fall(p, 1.7);
      front.globalAlpha = 0.35;
      const size = 8 + p.depth * 12;
      front.drawImage(dot, p.x - size / 2, p.y - size / 2, size, size);
      if (p.y > height + 20) Object.assign(p, make(false));
    }
    front.globalAlpha = 1;
  };
}

/** Layered rain with splashes, ripples and an occasional single lightning strike. */
function rain(width: number, height: number, small: boolean): Effect {
  const scale = Math.min(1.5, Math.max(0.4, (width * height) / (1280 * 800)));
  const make = (initial: boolean) => {
    const depth = Math.random();
    return {
      x: rand(-150, width + 150),
      y: initial ? rand(0, height) : rand(-120, -20),
      depth,
      length: 9 + depth * 24,
      speed: 9 + depth * 15,
      floor: height - rand(4, 20 + (1 - depth) * 70),
    };
  };
  const drops = times((small ? 110 : 240) * scale, () => make(true));
  const near = times(small ? 5 : 12, () => make(true));
  const splashes: { x: number; y: number; vx: number; vy: number; life: number }[] = [];
  const ripples: { x: number; y: number; age: number }[] = [];
  let bolt: [number, number][] = [];
  let boltAge = 1;
  let nextStrike = performance.now() + 5000;

  const strike = () => {
    let x = rand(width * 0.12, width * 0.88);
    let y = 0;
    bolt = [[x, y]];
    while (y < height * 0.55) {
      x += rand(-38, 38);
      y += rand(22, 52);
      bolt.push([x, y]);
    }
    boltAge = 0;
  };

  return ({ back, front, dt, now, wind }) => {
    const slant = -2.2 + wind * 3;

    if (dt > 0 && now > nextStrike) {
      strike();
      nextStrike = now + rand(16000, 32000);
    }
    if (boltAge < 1) {
      boltAge += 0.035 * dt;
      const fade = Math.max(0, 1 - boltAge);
      back.fillStyle = `rgba(190,215,255,${0.1 * fade})`;
      back.fillRect(0, 0, width, height);
      back.strokeStyle = `rgba(225,240,255,${0.85 * fade})`;
      back.lineWidth = 2.5;
      back.lineJoin = "round";
      back.shadowColor = "#9cc8ff";
      back.shadowBlur = 18;
      back.beginPath();
      bolt.forEach(([x, y], i) => (i ? back.lineTo(x, y) : back.moveTo(x, y)));
      back.stroke();
      back.shadowBlur = 0;
    }

    back.lineCap = "round";
    for (const p of drops) {
      back.strokeStyle = `rgba(180,220,255,${0.16 + p.depth * 0.45})`;
      back.lineWidth = 0.7 + p.depth * 1.1;
      back.beginPath();
      back.moveTo(p.x, p.y);
      back.lineTo(p.x + (slant * p.length) / p.speed, p.y + p.length);
      back.stroke();
      p.x += slant * dt;
      p.y += p.speed * dt;
      if (p.y + p.length < p.floor) continue;
      if (p.depth > 0.45 && splashes.length < 90) {
        for (const side of [-1, 1])
          splashes.push({ x: p.x, y: p.floor, vx: side * rand(0.5, 2), vy: -rand(1, 3), life: 1 });
      }
      if (Math.random() < 0.14 && ripples.length < 34) ripples.push({ x: p.x, y: p.floor, age: 0 });
      Object.assign(p, make(false));
    }

    back.fillStyle = "rgba(200,232,255,0.7)";
    for (let i = splashes.length - 1; i >= 0; i--) {
      const s = splashes[i]!;
      s.life -= 0.07 * dt;
      s.vy += 0.22 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      if (s.life <= 0) {
        splashes.splice(i, 1);
        continue;
      }
      back.globalAlpha = s.life;
      back.beginPath();
      back.arc(s.x, s.y, 1.4, 0, TAU);
      back.fill();
    }
    back.globalAlpha = 1;

    back.lineWidth = 1;
    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i]!;
      r.age += 0.022 * dt;
      if (r.age >= 1) {
        ripples.splice(i, 1);
        continue;
      }
      back.strokeStyle = `rgba(160,215,255,${0.5 * (1 - r.age)})`;
      back.beginPath();
      back.ellipse(r.x, r.y, r.age * 30, r.age * 7, 0, 0, TAU);
      back.stroke();
    }

    if (!front) return;
    front.strokeStyle = "rgba(200,230,255,0.22)";
    front.lineWidth = 2;
    front.lineCap = "round";
    for (const p of near) {
      front.beginPath();
      front.moveTo(p.x, p.y);
      front.lineTo(p.x + slant * 2, p.y + p.length * 1.8);
      front.stroke();
      p.x += slant * 1.6 * dt;
      p.y += p.speed * 1.5 * dt;
      if (p.y > height) Object.assign(p, make(false));
    }
  };
}

/** Warm light motes, tumbling leaves and petals, and a few butterflies. */
function summer(width: number, height: number, small: boolean): Effect {
  const scale = Math.min(1.4, Math.max(0.45, (width * height) / (1280 * 800)));
  const glow = softDot("rgba(255,226,140,0.9)", "rgba(255,170,60,0)");
  const mote = (initial: boolean) => ({
    x: rand(0, width),
    y: initial ? rand(0, height) : height + 20,
    size: rand(4, 16),
    speed: rand(0.15, 0.55),
    phase: rand(0, 100),
  });
  const leaf = (initial: boolean) => ({
    x: rand(-40, width),
    y: initial ? rand(0, height) : rand(-80, -20),
    size: rand(6, 13),
    speed: rand(0.45, 1.1),
    phase: rand(0, TAU),
    spin: rand(0, TAU),
    color: ["#8fcf5b", "#d9c34a", "#ff9d6c", "#ff7f9f"][Math.floor(rand(0, 4))]!,
  });
  const motes = times((small ? 28 : 60) * scale, () => mote(true));
  const leaves = times((small ? 9 : 22) * scale, () => leaf(true));
  const near = times(small ? 2 : 5, () => leaf(true));
  const butterflies = times(small ? 2 : 4, (i) => ({
    phase: rand(0, TAU),
    baseY: height * rand(0.25, 0.75),
    x: rand(0, width),
    speed: rand(0.35, 0.75) * (i % 2 ? -1 : 1),
    color: ["#ffd23f", "#ff8fab", "#7be0d6", "#ffa552"][i % 4]!,
  }));

  const drawLeaf = (ctx: Ctx, p: ReturnType<typeof leaf>, alpha: number, grow: number) => {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.spin);
    // Squashing the width makes the leaf appear to turn over.
    ctx.scale(Math.cos(p.phase * 2) * 0.7 + 0.3 || 0.1, 1);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.color;
    const s = p.size * grow;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.quadraticCurveTo(s * 0.9, -s * 0.1, 0, s);
    ctx.quadraticCurveTo(-s * 0.9, -s * 0.1, 0, -s);
    ctx.fill();
    ctx.strokeStyle = "rgba(60,40,20,0.35)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.7);
    ctx.lineTo(0, s * 1.25);
    ctx.stroke();
    ctx.restore();
  };

  return ({ back, front, dt, wind }) => {
    for (const p of motes) {
      p.phase += 0.02 * dt;
      p.y -= p.speed * dt;
      p.x += (Math.sin(p.phase) * 0.35 + wind) * dt;
      back.globalAlpha = Math.max(0.05, 0.45 + Math.sin(p.phase * 1.7) * 0.4);
      back.drawImage(glow, p.x - p.size, p.y - p.size, p.size * 2, p.size * 2);
      if (p.y < -20) Object.assign(p, mote(false));
    }
    const fall = (p: ReturnType<typeof leaf>, boost: number) => {
      p.phase += 0.018 * dt;
      p.spin += 0.012 * dt;
      p.y += p.speed * boost * dt;
      p.x += (Math.sin(p.phase) * 1.2 + 0.35 + wind * 2) * dt;
      if (p.y > height + 30 || p.x > width + 60) Object.assign(p, leaf(false));
    };
    for (const p of leaves) {
      fall(p, 1);
      drawLeaf(back, p, 0.8, 1);
    }
    for (const b of butterflies) {
      b.phase += 0.02 * dt;
      b.x += b.speed * dt;
      if (b.x > width + 30) b.x = -30;
      if (b.x < -30) b.x = width + 30;
      const y = b.baseY + Math.sin(b.phase) * 46 + Math.sin(b.phase * 3.1) * 12;
      const flap = 0.25 + Math.abs(Math.sin(b.phase * 11)) * 0.75;
      back.save();
      back.translate(b.x, y);
      back.rotate(Math.sin(b.phase * 1.3) * 0.25);
      back.globalAlpha = 0.9;
      back.fillStyle = b.color;
      for (const side of [-1, 1]) {
        back.beginPath();
        back.ellipse(side * 6 * flap, -4, 7 * flap, 7.5, side * 0.5, 0, TAU);
        back.ellipse(side * 4.5 * flap, 5, 5 * flap, 4.5, side * -0.5, 0, TAU);
        back.fill();
      }
      back.fillStyle = "#3a2418";
      back.fillRect(-1, -8, 2, 16);
      back.restore();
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

const EFFECTS: Record<Season, typeof snow> = { winter: snow, rain, summer };

export function createEffect(season: Season, width: number, height: number, small: boolean) {
  return EFFECTS[season](width, height, small);
}
