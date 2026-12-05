import { useEffect, useId, useState } from "react";
import type { Ritu } from "@/lib/season";
import { POSES, type Pose } from "./poses";

/** Original heroes. Each has its own suit colours, hair and one signature power. */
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

const EDGE = "#241236";

type Move = {
  /** How far each arm is raised outward, in degrees (0 hangs down, 180 is straight up). */
  r: number;
  l: number;
  hop?: boolean;
  wave?: boolean;
  sway?: boolean;
  /** Leg swing in degrees: positive spreads them, a stride puts one forward. */
  spread?: number;
  stride?: boolean;
  fly?: boolean;
  seated?: boolean;
};

const MOVES: Partial<Record<Pose, Move>> = {
  idle: { r: 14, l: 14 },
  wave: { r: 152, l: 14, wave: true },
  wink: { r: 140, l: 14 },
  cheer: { r: 165, l: 165, hop: true },
  jump: { r: 165, l: 165, hop: true, spread: 14 },
  dance: { r: 120, l: 40, sway: true },
  cast: { r: 100, l: 100 },
  fix: { r: 100, l: 100 },
  point: { r: 95, l: 14 },
  run: { r: 45, l: 130, stride: true },
  fly: { r: 140, l: 30, fly: true },
  sit: { r: 24, l: 24, seated: true },
  sleep: { r: 10, l: 10, seated: true },
};

/** A glove with a thumb and little fingers, hanging down from the end of an arm. */
function Glove({ fill, accent }: { fill: string; accent: string }) {
  return (
    <g>
      {[-6, 0, 6].map((x) => (
        <circle
          key={x}
          cx={x}
          cy={x === 0 ? 46 : 44}
          r="4.2"
          fill={fill}
          stroke={EDGE}
          strokeWidth="1.6"
        />
      ))}
      <ellipse
        cx="-10"
        cy="33"
        rx="4.4"
        ry="6.4"
        transform="rotate(24 -10 33)"
        fill={fill}
        stroke={EDGE}
        strokeWidth="1.6"
      />
      <circle cx="0" cy="35" r="10.5" fill={fill} stroke={EDGE} strokeWidth="1.8" />
      <path d="M-7 29h14" stroke={accent} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

export function PowerHero({ ritu, pose = "idle" }: { ritu: Ritu; pose?: Pose }) {
  const hero = usePowerHero();
  const uid = useId().replace(/[^a-zA-Z0-9-]/g, "");
  const g = (name: string) => `url(#${name}-${uid})`;
  const move = MOVES[pose] ?? MOVES.idle!;
  const active = ["cast", "cheer", "jump", "fly", "run", "fix"].includes(pose);
  const mood = POSES[pose]?.face ?? "happy";
  const asleep = mood === "asleep" || pose === "sleep";
  const winking = mood === "wink" || pose === "wink";
  const surprised = mood === "surprised";

  // Outward arm angles: the right-hand arm turns anticlockwise, the left-hand arm clockwise.
  const armR = `translate(148 160) rotate(${-move.r})`;
  const armL = `translate(92 160) rotate(${move.l})`;
  const legL = move.stride ? 22 : (move.spread ?? 0);
  const legR = move.stride ? -22 : -(move.spread ?? 0);
  const lift = move.fly ? -26 : move.seated ? 16 : 0;
  const lean = move.fly ? -10 : move.stride ? 6 : 0;

  const eye = (x: number, closed: boolean) =>
    closed ? (
      <path
        d={`M${x - 13} 94q13 10 26 0`}
        stroke={EDGE}
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
    ) : (
      <g className="chibi-eye">
        <ellipse cx={x} cy="92" rx="14.5" ry={surprised ? 21 : 18.5} fill={g("eye")} stroke={EDGE} />
        <ellipse cx={x} cy="99" rx="9" ry="7" fill={hero.accent} opacity=".35" />
        <circle cx={x - 5} cy="84" r="6" fill="#fff" />
        <circle cx={x + 5} cy="100" r="3" fill="#fff" opacity=".95" />
      </g>
    );

  const leg = (x: number, turn: number) => (
    <g transform={`rotate(${turn} ${x + 11} 222)`}>
      <rect x={x} y="220" width="22" height="40" rx="10" fill={g("suit")} stroke={EDGE} strokeWidth="2" />
      <path
        d={`M${x - 3} 258q14-14 28 0v6q-14 10-28 0z`}
        fill={hero.accent}
        stroke={EDGE}
        strokeWidth="2"
      />
      <ellipse cx={x + 11} cy="266" rx="16" ry="9" fill={hero.shade} stroke={EDGE} strokeWidth="2" />
    </g>
  );

  const arm = (transform: string, wave?: string) => (
    <g transform={transform}>
      <g className={wave}>
        <rect x="-9" y="-6" width="18" height="40" rx="9" fill={g("suit")} stroke={EDGE} strokeWidth="2" />
        <Glove fill={hero.accent} accent={hero.shade} />
      </g>
    </g>
  );

  return (
    <svg
      viewBox="0 52 240 304"
      className="anime power-hero-character chibi size-full overflow-visible"
      data-character={hero.id}
      data-hero={hero.name}
      data-power={hero.power}
      data-action={hero.action}
      data-line={hero.line}
      data-ritu={ritu}
      data-pose={pose}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={`suit-${uid}`} cx=".35" cy=".25" r=".9">
          <stop stopColor="#fff" stopOpacity=".5" />
          <stop offset=".3" stopColor={hero.suit} />
          <stop offset="1" stopColor={hero.shade} />
        </radialGradient>
        <linearGradient id={`cape-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={hero.accent} />
          <stop offset="1" stopColor={hero.suit} />
        </linearGradient>
        <radialGradient id={`skin-${uid}`} cx=".4" cy=".3" r=".85">
          <stop stopColor="#fff1e6" />
          <stop offset=".6" stopColor="#ffd9bd" />
          <stop offset="1" stopColor="#f2b48f" />
        </radialGradient>
        <radialGradient id={`eye-${uid}`} cx=".5" cy=".3" r=".9">
          <stop stopColor="#4a3366" />
          <stop offset="1" stopColor="#140a24" />
        </radialGradient>
        <radialGradient id={`floor-${uid}`}>
          <stop stopColor="#000" stopOpacity=".5" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse className="a-shadow" cx="120" cy="340" rx="64" ry="9" fill={g("floor")} />
      <g className="hero-circle-magic" fill="none" stroke={hero.accent} strokeWidth="2.4">
        <ellipse cx="120" cy="338" rx="78" ry="13" opacity=".9" />
        <ellipse
          className="hero-dash"
          cx="120"
          cy="338"
          rx="58"
          ry="9"
          opacity=".6"
          strokeDasharray="6 8"
        />
      </g>
      <PowerFX hero={hero} active={active} />

      <g transform={`translate(0 ${70 + lift}) rotate(${lean} 120 200)`}>
        <g className={`chibi-body${move.hop ? " chibi-hop" : ""}${move.sway ? " chibi-sway" : ""}`}>
          <g className="chibi-cape">
            <path
              d="M94 148Q58 190 46 250q18-12 30 2 14-14 30 0 14-12 28 0 16-14 30 0 14-14 30-2-12-60-48-102z"
              fill={g("cape")}
              stroke={EDGE}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M100 160Q74 196 66 240"
              stroke="#fff"
              strokeOpacity=".35"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>

          {!move.seated && (
            <>
              {leg(95, legL)}
              {leg(123, legR)}
            </>
          )}
          {move.seated && (
            <>
              <ellipse cx="96" cy="248" rx="16" ry="20" transform="rotate(70 96 248)" fill={g("suit")} stroke={EDGE} strokeWidth="2" />
              <ellipse cx="144" cy="248" rx="16" ry="20" transform="rotate(-70 144 248)" fill={g("suit")} stroke={EDGE} strokeWidth="2" />
              <ellipse cx="72" cy="254" rx="12" ry="9" fill={hero.shade} stroke={EDGE} strokeWidth="2" />
              <ellipse cx="168" cy="254" rx="12" ry="9" fill={hero.shade} stroke={EDGE} strokeWidth="2" />
            </>
          )}

          <path
            d="M92 146h56q12 0 12 14v46q0 16-14 16H94q-14 0-14-16v-46q0-14 12-14z"
            fill={g("suit")}
            stroke={EDGE}
            strokeWidth="2.4"
          />
          <rect x="82" y="204" width="76" height="11" rx="5" fill={hero.accent} stroke={EDGE} strokeWidth="2" />
          <circle cx="120" cy="209.5" r="6" fill={hero.shade} stroke={EDGE} strokeWidth="1.6" />
          <circle cx="120" cy="178" r="15" fill={hero.accent} stroke={EDGE} strokeWidth="2" />
          <path
            d="M120 168l3.6 7.4 8.1 1.1-5.9 5.7 1.4 8-7.2-3.8-7.2 3.8 1.4-8-5.9-5.7 8.1-1.1z"
            fill={hero.suit}
            stroke={EDGE}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />

          {arm(armL)}
          {arm(armR, move.wave ? "chibi-wave" : undefined)}

          <g className="chibi-head">
            <path
              d="M52 96Q44 54 72 40L64 10l26 22 12-30 20 28 16-26 8 28 28-18-4 30q34 14 32 50-14-26-50-30H102Q66 70 52 96z"
              fill={hero.hair}
              stroke={EDGE}
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <ellipse cx="56" cy="96" rx="11" ry="13" fill={g("skin")} stroke={EDGE} strokeWidth="2.2" />
            <ellipse cx="184" cy="96" rx="11" ry="13" fill={g("skin")} stroke={EDGE} strokeWidth="2.2" />
            <ellipse cx="120" cy="92" rx="66" ry="56" fill={g("skin")} stroke={EDGE} strokeWidth="2.6" />
            <path
              d="M58 84Q70 40 120 40t62 44q-14-16-34-14l-14 20-18-20-20 18-14-18q-20-2-32 6z"
              fill={hero.hair}
              stroke={EDGE}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M84 52q22-12 44-6"
              stroke="#fff"
              strokeOpacity=".35"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path d="M78 72l26 6M162 72l-26 6" stroke={EDGE} strokeWidth="4.4" strokeLinecap="round" />
            {eye(94, asleep)}
            {eye(146, asleep || winking)}
            <ellipse cx="72" cy="114" rx="11" ry="7" fill="#ff7f9f" opacity=".5" />
            <ellipse cx="168" cy="114" rx="11" ry="7" fill="#ff7f9f" opacity=".5" />
            {surprised ? (
              <ellipse cx="120" cy="122" rx="7" ry="9" fill="#7a2338" stroke={EDGE} strokeWidth="2" />
            ) : (
              <g>
                <path
                  d="M104 114q16 22 32 0z"
                  fill="#7a2338"
                  stroke={EDGE}
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path d="M111 121q9 8 18 0" stroke="#ff8fa8" strokeWidth="5" strokeLinecap="round" />
              </g>
            )}
          </g>
        </g>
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
