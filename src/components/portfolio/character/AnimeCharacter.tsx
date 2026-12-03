import { useId } from "react";
import type { Ritu } from "@/lib/season";
import { CLOTHES, SKIN, type Clothes } from "./clothes";
import { Face } from "./Face";
import { Headwear, ScarfTail, ScarfWrap, Torso } from "./Outfit";
import {
  HIPS,
  POSES,
  SHOULDERS,
  taper,
  UMBRELLA_ARM,
  UMBRELLA_POSES,
  type Limb,
  type Pose,
} from "./poses";
import { BackEffects, FrontEffects, Umbrella } from "./Props";

const INK = "#231a33";
const line = { stroke: INK, strokeWidth: 2.6, strokeLinejoin: "round" as const };

type Side = "left" | "right";

/** Realistic proportions: a smaller head on a longer body, scaled about the chin. */
const HEAD_SCALE = "translate(120 176) scale(0.64) translate(-120 -176)";
const LEG_STRETCH = 1.4;
const ARM_STRETCH = 1.25;

const stretchLimb = (limb: Limb, from: [number, number], kx: number, ky: number): Limb => ({
  ...limb,
  bend: [from[0] + (limb.bend[0] - from[0]) * kx, from[1] + (limb.bend[1] - from[1]) * ky],
  end: [from[0] + (limb.end[0] - from[0]) * kx, from[1] + (limb.end[1] - from[1]) * ky],
});

function Leg({ side, limb: base, clothes }: { side: Side; limb: Limb; clothes: Clothes }) {
  const hip = HIPS[side];
  const limb = stretchLimb(base, hip, 1, LEG_STRETCH);
  const [x, y] = limb.end;
  const toe = side === "left" ? -4 : 4;
  const knee: [number, number] = [(hip[0] + limb.bend[0]) / 2, (hip[1] + limb.bend[1]) / 2];
  return (
    <g className={`a-leg a-leg-${side}`} style={{ transformOrigin: `${hip[0]}px ${hip[1]}px` }}>
      <path d={taper(hip, limb.bend, limb.end, 25, 15)} fill={SKIN} {...line} />
      {/* Knee socks with a coloured band. */}
      <path d={taper(knee, limb.bend, limb.end, 18, 15)} fill="#f7f3ff" {...line} />
      <path d={taper(knee, knee, [knee[0], knee[1] + 3], 17, 17)} fill={clothes.trim} {...line} />
      <g transform={`translate(${x + toe} ${y})`}>
        <path d="M-14 2q2-13 14-12t14 11q3 13-7 14H-8q-10-1-6-13z" fill={clothes.shoe} {...line} />
        <path d="M-12 12h24" stroke={clothes.sole} strokeWidth="4.5" strokeLinecap="round" />
        <path d="M-7-3q7-4 13 0" stroke="#fff" strokeOpacity=".7" strokeWidth="2.5" />
      </g>
    </g>
  );
}

function Tail({ trim, hair, mirror }: { trim: string; hair: string; mirror?: boolean }) {
  return (
    <g transform={mirror ? "matrix(-1 0 0 1 240 0)" : undefined}>
      <g
        className={`a-tail ${mirror ? "a-tail-late" : ""}`}
        style={{ transformOrigin: "70px 92px" }}
      >
        <path
          d="M72 86C32 80 6 128 14 190c3 28 18 50 30 50-8-26-2-50 12-72 8-14 22-30 30-44z"
          fill={`url(#${hair})`}
          {...line}
        />
        <path
          d="M30 140q-6 30 6 60"
          stroke="#a99cff"
          strokeWidth="3"
          strokeLinecap="round"
          opacity=".6"
        />
        <path d="M68 90l-18-14q-5 14 2 26zM68 90l15-18q7 12-1 24z" fill={trim} {...line} />
        <circle cx="68" cy="90" r="4.5" fill={trim} {...line} />
      </g>
    </g>
  );
}

function Hand({ limb, fill }: { limb: Limb; fill: string }) {
  const [x, y] = limb.end;
  return (
    <g transform={`translate(${x} ${y}) scale(0.85)`} fill={fill} {...line}>
      {limb.hand === "peace" && (
        <path d="M-6-5l-7-19q4-6 9-1l5 16 3-18q7-4 8 3l-3 19z" strokeWidth="2.2" />
      )}
      {limb.hand === "point" && <path d="M4-8l20-5q6 3 1 9L8 3z" strokeWidth="2.2" />}
      <circle r="10.5" />
      {limb.hand === "open" && (
        <path d="M-7-6q-9-7-3-10t8 5M-3 6q5 4 10 0" fill="none" strokeWidth="2" />
      )}
    </g>
  );
}

function Arm({ side, limb: base, clothes }: { side: Side; limb: Limb; clothes: Clothes }) {
  const shoulder = SHOULDERS[side];
  const limb = stretchLimb(base, shoulder, ARM_STRETCH, ARM_STRETCH);
  const [ex, ey] = limb.end;
  const cuff: [number, number] = [ex + (limb.bend[0] - ex) * 0.22, ey + (limb.bend[1] - ey) * 0.22];
  const upper: [number, number] = [
    (shoulder[0] + limb.bend[0]) / 2,
    (shoulder[1] + limb.bend[1]) / 2,
  ];
  return (
    <g
      className={`a-arm a-arm-${side}`}
      style={{ transformOrigin: `${shoulder[0]}px ${shoulder[1]}px` }}
    >
      {clothes.longSleeve ? (
        // Sleeves flare toward the wrist, as in anime costumes.
        <>
          <path d={taper(shoulder, limb.bend, cuff, 18, 24)} fill={clothes.coat} {...line} />
          <circle cx={shoulder[0]} cy={shoulder[1]} r="7" fill={clothes.coat} />
        </>
      ) : (
        <>
          <path d={taper(shoulder, limb.bend, limb.end, 15, 10)} fill={SKIN} {...line} />
          <path d={taper(shoulder, upper, limb.bend, 21, 20)} fill={clothes.coat} {...line} />
        </>
      )}
      <Hand limb={limb} fill={clothes.hand} />
    </g>
  );
}

/** Original anime-style character. Decorative: callers hide it from assistive tech. */
export function AnimeCharacter({ ritu, pose = "idle" }: { ritu: Ritu; pose?: Pose }) {
  const uid = useId().replace(/[^a-zA-Z0-9-]/g, "");
  const iris = `iris-${uid}`;
  const hair = `hair-${uid}`;
  const clothes = CLOTHES[ritu];
  const body = POSES[pose];
  const umbrella = ritu === "varsha" && UMBRELLA_POSES.includes(pose);
  const leftArm = umbrella ? UMBRELLA_ARM : body.arms[0];
  const seated = pose === "sit" || pose === "sleep";

  return (
    <svg
      viewBox="0 52 240 304"
      className="anime size-full overflow-visible"
      // The stylesheet holds the umbrella arm still when data-outfit is "rain".
      data-outfit={ritu === "varsha" ? "rain" : ritu}
      data-pose={pose}
      data-umbrella={umbrella || undefined}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={iris} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#17124d" />
          <stop offset=".45" stopColor="#3556d8" />
          <stop offset=".8" stopColor="#2fc4e8" />
          <stop offset="1" stopColor="#b4fff0" />
        </linearGradient>
        <linearGradient id={hair} x1="0" y1="0" x2=".7" y2="1">
          <stop stopColor="#5a4a92" />
          <stop offset=".45" stopColor="#2e2458" />
          <stop offset="1" stopColor="#17112f" />
        </linearGradient>
      </defs>

      <ellipse className="a-shadow" cx="120" cy="340" rx="56" ry="7" fill="#000" opacity=".25" />
      <BackEffects pose={pose} />

      <g className="a-body">
        {umbrella && <Umbrella />}
        <ScarfTail ritu={ritu} />
        {!seated && (
          <>
            <Leg side="left" limb={body.legs[0]} clothes={clothes} />
            <Leg side="right" limb={body.legs[1]} clothes={clothes} />
          </>
        )}
        <g className="a-upper">
          <g transform={HEAD_SCALE}>
            <Tail trim={clothes.trim} hair={hair} />
            <Tail trim={clothes.trim} hair={hair} mirror />
          </g>
          <g transform={HEAD_SCALE}>
            <g className="a-hair-back">
              <path
                className="a-locks"
                d="M56 92C34 46 74 8 120 12c56-6 98 42 72 92l22 18-18 3 16 32-28-12 4 30-24-19-6 20-16-22H98l-16 22-6-22-24 19 4-30-28 12 16-32-18-3z"
                fill={`url(#${hair})`}
                {...line}
              />
            </g>
          </g>
          {ritu === "varsha" && (
            <path d="M66 158q-6 54 54 46 62 8 54-46z" fill="#e5ac1c" {...line} />
          )}
          <path d="M111 164h18v22h-18z" fill="#efb597" />
          <Torso ritu={ritu} />
          {!seated && <ScarfWrap ritu={ritu} />}

          <g transform={HEAD_SCALE}>
            <g className="a-head">
              <g className="a-face">
                <g fill={SKIN} {...line}>
                  <ellipse cx="60" cy="121" rx="9" ry="13" />
                  <ellipse cx="180" cy="121" rx="9" ry="13" />
                  <path d="M60 100c0-38 25-56 60-56s60 18 60 56c0 28-8 47-27 59q-19 15-33 17-14-2-33-17c-19-12-27-31-27-59z" />
                </g>
                <path
                  d="M62 96q26 4 38-20 8 20 27 22 5-14 2-26 20 22 49 24-6-48-58-50-49 2-58 50z"
                  fill="#eaa98c"
                  opacity=".42"
                />
              </g>
              <g className="a-features">
                <g transform="translate(120 140) scale(0.86) translate(-120 -140)">
                  <Face mood={body.face} iris={iris} />
                </g>
              </g>
              <g className="a-bangs">
                <path
                  d="M58 118C38 62 70 24 118 24c52-6 86 36 64 94q-3-22-12-33-1 14-8 21-3-24-20-39 0 19-15 30 3-16-2-28-12 24-38 31 8-12 6-22-11 18-25 22 2-8 1-13-9 11-11 31z"
                  fill={`url(#${hair})`}
                  {...line}
                />
                <path
                  className="a-locks"
                  d="M58 104q-18 38 2 72-1-24 13-40-9-12-8-30zM182 104q18 38-2 72 1-24-13-40 9-12 8-30z"
                  fill={`url(#${hair})`}
                  {...line}
                  strokeWidth="2.2"
                />
                <path
                  d="M70 66l12-12 4 8 14-18 4 10 18-14 5 11 19-9 2 10 18 4-12 1-6-5-2 9-17-6-5 10-14-8-9 14-5-9-12 13-2-9z"
                  fill="#a99cff"
                  opacity=".8"
                />
                <path
                  d="M88 82q-3 14-16 24M126 70q8 12 8 28M156 70q12 13 13 30"
                  stroke="#0e0922"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  opacity=".7"
                />
              </g>
              {ritu !== "shishir" && ritu !== "grishma" && (
                <path
                  className="a-ahoge"
                  d="M117 24q-8-32 31-24-24 5-18 25z"
                  fill="#2e2458"
                  {...line}
                  strokeWidth="2.2"
                />
              )}
              <g className="a-hat">
                <Headwear ritu={ritu} />
              </g>
            </g>
          </g>
        </g>
        {/* Legs come forward over the body when sitting. */}
        {seated && (
          <>
            <Leg side="left" limb={body.legs[0]} clothes={clothes} />
            <Leg side="right" limb={body.legs[1]} clothes={clothes} />
          </>
        )}
        <g className="a-arms">
          <Arm side="left" limb={leftArm} clothes={clothes} />
          <Arm side="right" limb={body.arms[1]} clothes={clothes} />
        </g>
        <FrontEffects pose={pose} />
      </g>
    </svg>
  );
}
