import { useEffect, useId, useState } from "react";
import type { Ritu } from "@/lib/season";
import { HIPS, POSES, SHOULDERS, taper, type Limb, type Pose } from "./poses";

/** Original heroes. Each has its own suit colours, headgear and one signature power. */
export type PowerHeroInfo = {
  id: string;
  name: string;
  suit: string;
  shade: string;
  accent: string;
  hair: string;
  power: string;
  head: "visor" | "helmet" | "hood" | "goggles";
  action: string;
  line: string;
};

const HEROES: PowerHeroInfo[] = [
  { id: "volt", name: "Volt", suit: "#2f6bff", shade: "#101a4a", accent: "#ffe45c", hair: "#1c1f3a", power: "lightning", head: "visor", action: "Lightning dash", line: "Charged and ready" },
  { id: "frost", name: "Frost", suit: "#5cc8ff", shade: "#16385a", accent: "#e8fbff", hair: "#d9f3ff", power: "ice", head: "hood", action: "Ice crystals", line: "Cool head, warm heart" },
  { id: "blaze", name: "Blaze", suit: "#e8452c", shade: "#4a1410", accent: "#ffb23c", hair: "#2a1410", power: "fire", head: "goggles", action: "Fire burst", line: "Turn up the heat" },
  { id: "gale", name: "Gale", suit: "#2fbf9a", shade: "#0f3a37", accent: "#d9fff3", hair: "#173a37", power: "wind", head: "helmet", action: "Wind spin", line: "Fast as the wind" },
  { id: "terra", name: "Terra", suit: "#9a6a3c", shade: "#3a2514", accent: "#ffd18a", hair: "#2a1c10", power: "earth", head: "helmet", action: "Rock shield", line: "Solid as the ground" },
  { id: "tide", name: "Tide", suit: "#1f8fd6", shade: "#0c2b55", accent: "#9ff0ff", hair: "#0c2b55", power: "water", head: "goggles", action: "Water wave", line: "Flow with it" },
  { id: "lumen", name: "Lumen", suit: "#f2c230", shade: "#5a3b0c", accent: "#fffbe0", hair: "#5a3b0c", power: "light", head: "visor", action: "Light flash", line: "Bright ideas only" },
  { id: "umbra", name: "Umbra", suit: "#4b3a8f", shade: "#120d2b", accent: "#c7a8ff", hair: "#120d2b", power: "shadow", head: "hood", action: "Shadow portal", line: "Quiet and quick" },
  { id: "chrono", name: "Chrono", suit: "#b9852f", shade: "#2b1c08", accent: "#8ff3d1", hair: "#3b2a12", power: "time", head: "visor", action: "Time rings", line: "Right on time" },
  { id: "ferro", name: "Ferro", suit: "#7a8aa3", shade: "#222b3a", accent: "#ff6a6a", hair: "#222b3a", power: "magnet", head: "helmet", action: "Magnet field", line: "Stay attracted to goals" },
  { id: "verdant", name: "Verdant", suit: "#3fae4f", shade: "#10361a", accent: "#c9ff8a", hair: "#10361a", power: "vines", head: "hood", action: "Vine whip", line: "Grow every day" },
  { id: "kelvin", name: "Kelvin", suit: "#27b6c9", shade: "#0b3340", accent: "#f4fdff", hair: "#0b3340", power: "coolair", head: "goggles", action: "Cool-air wave", line: "Keeping the world cool" },
];

let pageHero: PowerHeroInfo | null = null;
const KEY = "portfolio-power-hero";
function getPageHero() {
  if (!pageHero) {
    let previous: string | null = null;
    try {
      if (typeof window !== "undefined") previous = window.sessionStorage.getItem(KEY);
    } catch {
      /* storage may be unavailable */
    }
    const choices = HEROES.filter((item) => item.id !== previous);
    pageHero = choices[Math.floor(Math.random() * choices.length)] ?? HEROES[0]!;
    try {
      if (typeof window !== "undefined") window.sessionStorage.setItem(KEY, pageHero.id);
    } catch {
      /* storage may be unavailable */
    }
  }
  return pageHero;
}

/** The hero picked for this visit. The server and first render show Volt. */
export function usePowerHero() {
  const [hero, setHero] = useState<PowerHeroInfo>(HEROES[0]!);
  useEffect(() => setHero(getPageHero()), []);
  return hero;
}

/** Power poses: what each hero does when it casts, cheers or "fixes" a card. */
const SIGNATURE_POSES: Record<string, Partial<Record<Pose, Pose>>> = {
  volt: { cast: "run", cheer: "jump", fix: "cast" },
  frost: { cast: "cast", cheer: "wink", fix: "point" },
  blaze: { cast: "cast", cheer: "cheer", fix: "cast" },
  gale: { cast: "fly", cheer: "dance", fix: "fly" },
  terra: { cast: "cheer", cheer: "cast", fix: "jump" },
  tide: { cast: "cast", cheer: "dance", fix: "wink" },
  lumen: { cast: "point", cheer: "cheer", fix: "cast" },
  umbra: { cast: "cast", cheer: "wink", fix: "run" },
  chrono: { cast: "cast", cheer: "point", fix: "wink" },
  ferro: { cast: "cheer", cheer: "cast", fix: "point" },
  verdant: { cast: "cast", cheer: "dance", fix: "wink" },
  kelvin: { cast: "fly", cheer: "wink", fix: "point" },
};

function PowerFX({ hero, active }: { hero: PowerHeroInfo; active: boolean }) {
  const a = hero.accent;
  const stroke = {
    fill: "none",
    stroke: a,
    strokeWidth: 3.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <g className={`hero-power power-${hero.power}`} data-active={active || undefined}>
      {hero.power === "lightning" && (
        <g {...stroke}>
          <path d="M168 70l-30 62h24l-34 70 8-54H110l32-78z" />
          <path d="M60 140l-16 34h16l-14 36M196 150l12 24h-12l10 26" strokeWidth="2.5" />
        </g>
      )}
      {hero.power === "ice" && (
        <g {...stroke}>
          <path d="M60 150v40M44 170h32M49 159l22 22M71 159l-22 22M180 130v44M163 152h34M169 140l22 24M191 140l-22 24" />
          <path d="M120 78l8 14-8 14-8-14z" fill={a} />
        </g>
      )}
      {hero.power === "fire" && (
        <g fill={a} stroke="#e8452c" strokeWidth="2">
          <path d="M56 216c-18-20 4-34-2-54 22 12 30 34 16 54z" />
          <path d="M184 216c-18-20 4-34-2-54 22 12 30 34 16 54z" />
          <path d="M120 96c-16-22 6-30 0-52 20 14 28 36 12 52z" opacity=".85" />
        </g>
      )}
      {hero.power === "wind" && (
        <g {...stroke}>
          <path d="M30 150q50-26 100 0t92-10M24 190q60-24 110 4t84-8M50 112q40-18 76 2" />
        </g>
      )}
      {hero.power === "earth" && (
        <g fill={a} stroke="#3a2514" strokeWidth="2.5" strokeLinejoin="round">
          <path d="M44 240l16-40 18 38zM172 244l14-48 22 44zM96 260l12-26 16 28z" />
          <path d="M120 128l16 22-16 22-16-22z" opacity=".8" />
        </g>
      )}
      {hero.power === "water" && (
        <g {...stroke}>
          <path d="M26 246q24-22 48 0t48 0 48 0 48 0" />
          <path d="M40 226q20-16 40 0t40 0 40 0" opacity=".7" />
          <path d="M120 82c-10 14-14 22-6 28s16-8 6-28z" fill={a} />
        </g>
      )}
      {hero.power === "light" && (
        <g {...stroke}>
          <circle cx="120" cy="150" r="64" opacity=".5" />
          <path d="M120 60v-22M120 262v22M30 150H8M232 150h-22M56 86L40 70M200 86l16-16M56 214l-16 16M200 214l16 16" />
        </g>
      )}
      {hero.power === "shadow" && (
        <g fill="none" stroke={a} strokeWidth="3.5">
          <ellipse cx="120" cy="220" rx="68" ry="22" />
          <ellipse cx="120" cy="220" rx="46" ry="14" opacity=".7" />
          <circle cx="52" cy="150" r="10" fill={a} opacity=".6" />
          <circle cx="190" cy="120" r="7" fill={a} opacity=".6" />
        </g>
      )}
      {hero.power === "time" && (
        <g {...stroke}>
          <circle cx="120" cy="170" r="76" />
          <circle cx="120" cy="170" r="56" opacity=".7" />
          <path d="M120 170V124M120 170l30 14M120 100v-8M120 248v-8M44 170h8M196 170h-8" />
        </g>
      )}
      {hero.power === "magnet" && (
        <g {...stroke}>
          <path d="M40 130q-20 70 0 130M200 130q20 70 0 130M62 140q-12 56 0 112M178 140q12 56 0 112" />
          <path d="M104 96h32" strokeWidth="6" />
        </g>
      )}
      {hero.power === "vines" && (
        <g {...stroke} stroke="#3fae4f">
          <path d="M40 270q-22-60 14-96t-6-70M200 270q22-60-14-96t6-70" />
          <path
            d="M52 200q-20-4-24-22M188 200q20-4 24-22M58 150q18 0 22-18M182 150q-18 0-22-18"
            stroke={a}
          />
        </g>
      )}
      {hero.power === "coolair" && (
        <g {...stroke}>
          <path d="M30 140q50-20 100 4t96-8M26 184q56-18 104 6t88-6" opacity=".8" />
          <path d="M196 90v36M180 108h32M185 97l22 22M207 97l-22 22" />
          <path d="M52 100v28M40 114h24" />
        </g>
      )}
      {active && (
        <circle
          className="hero-burst"
          cx="120"
          cy="200"
          r="76"
          fill="none"
          stroke={a}
          strokeWidth="3"
        />
      )}
    </g>
  );
}

/** Anime proportions: a larger head on a longer body, scaled about the chin. */
const HEAD_SCALE = "translate(120 176) scale(0.8) translate(-120 -176)";
const LEG_STRETCH = 1.4;
const ARM_STRETCH = 1.22;
const stretch = (limb: Limb, from: [number, number], kx: number, ky: number): Limb => ({
  ...limb,
  bend: [from[0] + (limb.bend[0] - from[0]) * kx, from[1] + (limb.bend[1] - from[1]) * ky],
  end: [from[0] + (limb.end[0] - from[0]) * kx, from[1] + (limb.end[1] - from[1]) * ky],
});

const EDGE = "#0c0f1f";

export function PowerHero({ ritu, pose = "idle" }: { ritu: Ritu; pose?: Pose }) {
  const hero = usePowerHero();
  const uid = useId().replace(/[^a-zA-Z0-9-]/g, "");
  const signature = SIGNATURE_POSES[hero.id]?.[pose] ?? pose;
  const body = POSES[signature];
  const active = ["cast", "cheer", "jump", "fly", "run"].includes(pose);
  const seated = pose === "sit" || pose === "sleep";
  const g = (name: string) => `url(#${name}-${uid})`;
  const mood = body.face;

  const legs = body.legs.map((raw, index) => {
    const side = index === 0 ? "left" : "right";
    const hip = HIPS[side];
    const limb = stretch(raw, hip, 1, LEG_STRETCH);
    const [x, y] = limb.end;
    return (
      <g
        key={side}
        className={`a-leg a-leg-${side}`}
        style={{ transformOrigin: `${hip[0]}px ${hip[1]}px` }}
      >
        <path
          d={taper(hip, limb.bend, limb.end, 27, 17)}
          fill={g("limb")}
          stroke={EDGE}
          strokeWidth="1.2"
        />
        <path
          d={taper(hip, limb.bend, limb.end, 7, 4)}
          fill="#fff"
          opacity=".16"
          transform="translate(-6 0)"
        />
        <g transform={`translate(${x} ${y})`}>
          <path
            d="M-15 0q2-14 15-13t15 12q3 14-8 15H-9q-10-1-6-14z"
            fill={g("boot")}
            stroke={EDGE}
            strokeWidth="1.2"
          />
          <path
            d="M-12 12h24"
            stroke={hero.accent}
            strokeWidth="3"
            strokeLinecap="round"
            opacity=".9"
          />
        </g>
      </g>
    );
  });

  const arms = (
    [
      ["left", body.arms[0]],
      ["right", body.arms[1]],
    ] as const
  ).map(([side, raw]) => {
    const from = SHOULDERS[side];
    const limb = stretch(raw, from, ARM_STRETCH, ARM_STRETCH);
    return (
      <g
        key={side}
        className={`a-arm a-arm-${side}`}
        style={{ transformOrigin: `${from[0]}px ${from[1]}px` }}
      >
        <path
          d={taper(from, limb.bend, limb.end, 25, 15)}
          fill={g("limb")}
          stroke={EDGE}
          strokeWidth="1.2"
        />
        <path
          d={taper(from, limb.bend, limb.end, 6, 3)}
          fill="#fff"
          opacity=".18"
          transform="translate(-5 -1)"
        />
        <circle
          cx={from[0] + (side === "left" ? -7 : 7)}
          cy={from[1] - 2}
          r="7"
          fill={g("pad")}
          stroke={EDGE}
          strokeWidth="1.2"
        />
        <circle
          cx={limb.end[0]}
          cy={limb.end[1]}
          r="10"
          fill={g("glove")}
          stroke={hero.accent}
          strokeWidth="2"
        />
      </g>
    );
  });

  const eye = (x: number) => (
    <g key={x}>
      {mood === "asleep" ? (
        <path
          d={`M${x - 11} 120q11 8 22 0`}
          stroke={EDGE}
          strokeWidth="3.4"
          strokeLinecap="round"
        />
      ) : (
        <>
          <path
            d={`M${x - 14} 112q14-12 28 0v${mood === "surprised" ? 20 : 14}q-14 8-28 0z`}
            fill="#fff"
            stroke={EDGE}
            strokeWidth="2"
          />
          <ellipse cx={x} cy="120" rx="9" ry={mood === "surprised" ? 12 : 10} fill={g("iris")} />
          <ellipse cx={x} cy="121" rx="4.2" ry="5.2" fill={EDGE} />
          <circle cx={x - 3} cy="115.5" r="3.2" fill="#fff" />
          <circle cx={x + 4} cy="124" r="1.6" fill="#fff" opacity=".9" />
          <path
            d={`M${x - 15} 111q15-13 30 0`}
            stroke={EDGE}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
        </>
      )}
      <path
        d={`M${x - 14} 98q14-9 28-1`}
        stroke={hero.hair}
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </g>
  );

  return (
    <svg
      viewBox="0 52 240 304"
      className="anime power-hero-character size-full overflow-visible"
      data-character={hero.id}
      data-hero={hero.name}
      data-power={hero.power}
      data-action={hero.action}
      data-line={hero.line}
      data-ritu={ritu}
      data-pose={pose}
      data-action-pose={signature}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={`suit-${uid}`} cx=".3" cy=".22" r=".95">
          <stop stopColor="#fff" stopOpacity=".55" />
          <stop offset=".25" stopColor={hero.suit} />
          <stop offset="1" stopColor={hero.shade} />
        </radialGradient>
        <linearGradient id={`limb-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop stopColor={hero.shade} />
          <stop offset=".3" stopColor={hero.suit} />
          <stop offset=".62" stopColor={hero.suit} />
          <stop offset="1" stopColor={hero.shade} />
        </linearGradient>
        <radialGradient id={`pad-${uid}`} cx=".35" cy=".3" r=".8">
          <stop stopColor={hero.accent} />
          <stop offset="1" stopColor={hero.shade} />
        </radialGradient>
        <radialGradient id={`glove-${uid}`} cx=".35" cy=".3" r=".8">
          <stop stopColor="#fff" stopOpacity=".7" />
          <stop offset=".5" stopColor={hero.suit} />
          <stop offset="1" stopColor={hero.shade} />
        </radialGradient>
        <linearGradient id={`boot-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={hero.suit} />
          <stop offset="1" stopColor={hero.shade} />
        </linearGradient>
        <radialGradient id={`skin-${uid}`} cx=".38" cy=".3" r=".85">
          <stop stopColor="#ffe3cf" />
          <stop offset=".55" stopColor="#f0b995" />
          <stop offset="1" stopColor="#c98a68" />
        </radialGradient>
        <linearGradient id={`glass-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={hero.accent} stopOpacity=".95" />
          <stop offset=".5" stopColor={hero.suit} stopOpacity=".85" />
          <stop offset="1" stopColor={hero.shade} stopOpacity=".95" />
        </linearGradient>
        <radialGradient id={`iris-${uid}`} cx=".5" cy=".25" r=".9">
          <stop stopColor="#fff" stopOpacity=".6" />
          <stop offset=".35" stopColor={hero.accent} />
          <stop offset="1" stopColor={hero.suit} />
        </radialGradient>
        <radialGradient id={`floor-${uid}`}>
          <stop stopColor="#000" stopOpacity=".5" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse className="a-shadow" cx="120" cy="340" rx="64" ry="9" fill={g("floor")} />
      <g className="hero-circle-magic" fill="none" stroke={hero.accent} strokeWidth="2.4">
        <ellipse cx="120" cy="338" rx="78" ry="13" opacity=".9" />
        <ellipse cx="120" cy="338" rx="58" ry="9" opacity=".6" strokeDasharray="6 8" />
      </g>
      <PowerFX hero={hero} active={active} />

      <g className="a-body">
        {!seated && legs}
        <g className="a-upper">
          <path d="M111 160h18v26h-18z" fill={g("skin")} stroke={EDGE} strokeWidth="1.2" />
          <path
            d="M82 190q-2-24 20-28h36q22 4 20 28l-8 38q-30 14-60 0z"
            fill={g("suit")}
            stroke={EDGE}
            strokeWidth="1.4"
          />
          <path d="M98 166q22 14 44 0l6 14q-28 20-56 0z" fill={hero.shade} opacity=".75" />
          <path d="M120 188l-14 18 14 16 14-16z" fill={g("pad")} stroke={EDGE} strokeWidth="1.2" />
          <path
            d="M92 226q28 10 56 0v10q-28 10-56 0z"
            fill={hero.shade}
            stroke={hero.accent}
            strokeWidth="2"
          />
          <circle cx="120" cy="231" r="4.5" fill={hero.accent} />
          <path
            d="M91 196q-4 14 0 28"
            stroke="#fff"
            strokeOpacity=".22"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M149 196q4 14 0 28"
            stroke={hero.accent}
            strokeOpacity=".5"
            strokeWidth="3"
            strokeLinecap="round"
          />

          <g transform={HEAD_SCALE}>
            <g className="a-head">
              <g className="hero-hair">
                <path
                  d="M50 120C20 150 34 214 62 236c-6-34 2-52 12-62zM190 120c30 30 16 94-12 116 6-34-2-52-12-62z"
                  fill={hero.hair}
                  stroke={EDGE}
                  strokeWidth="2.2"
                />
                <path
                  d="M46 140c-10 26-4 52 10 70M194 140c10 26 4 52-10 70"
                  stroke="#fff"
                  strokeOpacity=".25"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </g>
              <path
                d="M52 130C34 98 66 28 120 28s86 70 68 102c-4-30-14-44-68-44s-64 14-68 44z"
                fill={hero.hair}
                stroke={EDGE}
                strokeWidth="2.4"
              />
              <ellipse
                cx="60"
                cy="124"
                rx="9"
                ry="14"
                fill={g("skin")}
                stroke={EDGE}
                strokeWidth="2.4"
              />
              <ellipse
                cx="180"
                cy="124"
                rx="9"
                ry="14"
                fill={g("skin")}
                stroke={EDGE}
                strokeWidth="2.4"
              />
              <path
                d="M60 100c0-38 25-56 60-56s60 18 60 56c0 28-8 47-27 59q-19 15-33 17-14-2-33-17c-19-12-27-31-27-59z"
                fill={g("skin")}
                stroke={EDGE}
                strokeWidth="2.4"
              />
              <path
                d="M70 78q50-24 100 0l4 14q-54-22-108 0z"
                fill={hero.hair}
                stroke={EDGE}
                strokeWidth="2"
              />
              <g className="a-features">
                {eye(97)}
                {eye(143)}
                <path
                  d="M120 126v14q-5 4-9 2"
                  stroke="#b97654"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d={
                    mood === "happy" || mood === "wink"
                      ? "M104 152q16 16 32 0"
                      : mood === "surprised"
                        ? "M114 154q6 10 12 0"
                        : "M106 154q14 8 28 0"
                  }
                  stroke="#8c3b4a"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                />
                <ellipse cx="82" cy="140" rx="9" ry="5" fill="#ff8a8a" opacity=".28" />
                <ellipse cx="158" cy="140" rx="9" ry="5" fill="#ff8a8a" opacity=".28" />
              </g>
              {hero.head === "visor" && (
                <g>
                  <path
                    d="M66 100q54-20 108 0l-4 34q-50 14-100 0z"
                    fill={g("glass")}
                    stroke={EDGE}
                    strokeWidth="2.4"
                    opacity=".92"
                  />
                  <path
                    d="M76 106q40-12 80-2"
                    stroke="#fff"
                    strokeOpacity=".65"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </g>
              )}
              {hero.head === "helmet" && (
                <g>
                  <path
                    d="M56 112C46 20 194 20 184 112l-18-10q-46-30-92 0z"
                    fill={g("suit")}
                    stroke={EDGE}
                    strokeWidth="2.6"
                  />
                  <path d="M120 30v52" stroke={hero.accent} strokeWidth="6" strokeLinecap="round" />
                  <path
                    d="M66 70q30-26 60-30"
                    stroke="#fff"
                    strokeOpacity=".5"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M56 112l-6 36 20 4zM184 112l6 36-20 4z"
                    fill={g("suit")}
                    stroke={EDGE}
                    strokeWidth="2.2"
                  />
                </g>
              )}
              {hero.head === "hood" && (
                <g>
                  <path
                    d="M50 150C28 60 64 22 120 22s92 38 70 128l-22-30q-8-30-48-30t-48 30z"
                    fill={g("suit")}
                    stroke={EDGE}
                    strokeWidth="2.6"
                  />
                  <path
                    d="M66 62q54-34 108 0"
                    stroke="#fff"
                    strokeOpacity=".4"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M72 104q48-18 96 0"
                    stroke={hero.accent}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </g>
              )}
              {hero.head === "goggles" && (
                <g>
                  <path
                    d="M56 98q64-14 128 0"
                    stroke={EDGE}
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  <circle cx="92" cy="86" r="19" fill={g("glass")} stroke={EDGE} strokeWidth="3" />
                  <circle cx="148" cy="86" r="19" fill={g("glass")} stroke={EDGE} strokeWidth="3" />
                  <path
                    d="M82 80q8-8 18-4M138 80q8-8 18-4"
                    stroke="#fff"
                    strokeOpacity=".7"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </g>
              )}
            </g>
          </g>
        </g>
        {seated && legs}
        <g className="a-arms">{arms}</g>
      </g>
    </svg>
  );
}

export const HERO_ROSTER = HEROES.map(({ id, name, power, action, line }) => ({
  id,
  name,
  power,
  action,
  line,
}));
