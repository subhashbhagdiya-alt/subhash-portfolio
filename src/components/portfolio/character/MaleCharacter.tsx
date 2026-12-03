import { useId } from "react";
import type { Ritu } from "@/lib/season";
import { CLOTHES, SKIN } from "./clothes";
import { BackEffects, FrontEffects, Umbrella } from "./Props";
import { HIPS, POSES, SHOULDERS, taper, UMBRELLA_ARM, UMBRELLA_POSES, type Limb, type Pose } from "./poses";

const INK = "#171329";
const outline = { stroke: INK, strokeWidth: 2.8, strokeLinejoin: "round" as const };
type Side = "left" | "right";

function Hand({ limb }: { limb: Limb }) {
  const [x, y] = limb.end;
  return <g transform={"translate(" + x + " " + y + ")"} fill={SKIN} {...outline}>
    {limb.hand === "peace" && <path d="M-6-5l-7-19q4-6 9-1l5 16 3-18q7-4 8 3l-3 19z" />}
    {limb.hand === "point" && <path d="M4-8l20-5q6 3 1 9L8 3z" />}
    <circle r="10.5" />
    {limb.hand === "open" && <path d="M-7-6q-9-7-3-10t8 5M-3 6q5 4 10 0" fill="none" strokeWidth="2" />}
  </g>;
}

function Arm({ side, limb, coat, trim }: { side: Side; limb: Limb; coat: string; trim: string }) {
  const shoulder = SHOULDERS[side];
  const [x, y] = limb.end;
  const cuff: [number, number] = [x + (limb.bend[0] - x) * .2, y + (limb.bend[1] - y) * .2];
  return <g className={"a-arm a-arm-" + side} style={{ transformOrigin: shoulder[0] + "px " + shoulder[1] + "px" }}>
    <path d={taper(shoulder, limb.bend, cuff, 23, 19)} fill={coat} {...outline} />
    <path d={taper(limb.bend, limb.bend, limb.end, 19, 14)} fill={coat} {...outline} />
    <path d={"M" + (cuff[0]-8) + " " + cuff[1] + "h16"} stroke={trim} strokeWidth="4" strokeLinecap="round" />
    <Hand limb={limb} />
  </g>;
}

function Leg({ side, limb, trousers, shoe, sole }: { side: Side; limb: Limb; trousers: string; shoe: string; sole: string }) {
  const hip = HIPS[side];
  const [x, y] = limb.end;
  return <g className={"a-leg a-leg-" + side} style={{ transformOrigin: hip[0] + "px " + hip[1] + "px" }}>
    <path d={taper(hip, limb.bend, limb.end, 22, 15)} fill={trousers} {...outline} />
    <path d={"M" + (limb.bend[0]-7) + " " + (limb.bend[1]+2) + "h14"} stroke="#a99cff" strokeOpacity=".45" strokeWidth="2" />
    <g transform={"translate(" + x + " " + y + ")"}>
      <path d="M-14 2q2-13 14-12t14 11q3 13-7 14H-8q-10-1-6-13z" fill={shoe} {...outline} />
      <path d="M-12 12h24" stroke={sole} strokeWidth="4.5" strokeLinecap="round" />
    </g>
  </g>;
}

/** Original male anime guide. Keeps the existing pose and roaming API intact. */
export function MaleCharacter({ ritu, pose = "idle" }: { ritu: Ritu; pose?: Pose }) {
  const uid = useId().replace(/[^a-zA-Z0-9-]/g, "");
  const iris = "male-iris-" + uid;
  const hair = "male-hair-" + uid;
  const hoodie = "male-hoodie-" + uid;
  const clothes = CLOTHES[ritu];
  const body = POSES[pose];
  const umbrella = ritu === "varsha" && UMBRELLA_POSES.includes(pose);
  const leftArm = umbrella ? UMBRELLA_ARM : body.arms[0];
  const seated = pose === "sit" || pose === "sleep";

  return <svg viewBox="0 0 240 336" className="anime size-full overflow-visible" data-character="male-guide"
    data-outfit={ritu === "varsha" ? "rain" : ritu} data-pose={pose} data-umbrella={umbrella || undefined}
    fill="none" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={iris} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#17124d" /><stop offset=".48" stopColor="#7258ff" /><stop offset=".82" stopColor="#39c8ef" /><stop offset="1" stopColor="#d9ffff" />
      </linearGradient>
      <linearGradient id={hair} x1="0" y1="0" x2=".8" y2="1">
        <stop stopColor="#51427f" /><stop offset=".45" stopColor="#211a3f" /><stop offset="1" stopColor="#0d0b1c" />
      </linearGradient>
      <linearGradient id={hoodie} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor={clothes.coat} /><stop offset="1" stopColor="#171329" />
      </linearGradient>
    </defs>
    <ellipse className="a-shadow" cx="120" cy="324" rx="58" ry="7" fill="#000" opacity=".25" />
    <BackEffects pose={pose} />
    <g className="a-body">
      {umbrella && <Umbrella />}
      <path className="a-scarf" d="M104 184C76 190 58 214 30 208c10 8 12 14 6 22 24 4 42-14 72-30z"
        fill={clothes.scarf} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      {!seated && <>
        <Leg side="left" limb={body.legs[0]} trousers={clothes.trousers} shoe={clothes.shoe} sole={clothes.sole} />
        <Leg side="right" limb={body.legs[1]} trousers={clothes.trousers} shoe={clothes.shoe} sole={clothes.sole} />
      </>}
      <g className="a-upper">
        <path d="M75 92C48 55 77 13 120 14c45-2 74 39 45 79l-9 34H84z" fill={"url(#" + hair + ")"} {...outline} />
        <path d="M111 164h18v22h-18z" fill={SKIN} />
        <path d="M87 187q-2-19 17-24h32q20 5 17 24l15 42q-48 19-96 0z" fill={"url(#" + hoodie + ")"} {...outline} />
        <path d="M91 185q29-27 58 0l-7 18q-22-12-44 0z" fill="#0d0b1c" stroke={clothes.trim} strokeWidth="3" />
        <path d="M111 190l9 13 9-13M120 205v31" stroke={clothes.trim} strokeWidth="3" strokeLinecap="round" />
        <path d="M103 225q17 9 34 0" stroke="#fff" strokeOpacity=".18" strokeWidth="2" fill="none" />
        <path d="M91 233l-5 22m63-22 5 22" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        <path d="M111 237q9 7 18 0" stroke={clothes.trim} strokeWidth="3" strokeLinecap="round" />
        {ritu === "vasant" && <path d="M146 211l4 5 6-1-3 6 2 5-6-2-4 4-1-6-5-2 5-3z" fill="#ffd27a" />}
        {ritu === "sharad" && <circle cx="145" cy="211" r="5" fill="#ffb15e" />}
        <g className="a-head">
          <path d="M60 104c0-39 25-58 60-58s60 19 60 58c0 31-12 53-34 66q-14 9-26 9t-26-9c-22-13-34-35-34-66z" fill={SKIN} {...outline} />
          <path d="M82 116q-2-22 17-22 15 0 18 18-17-8-35 4zm44-4q4-18 19-18 17 0 15 22-15-12-34-4z" fill="#fff" stroke={INK} strokeWidth="2" />
          <ellipse cx="100" cy="111" rx="7" ry="11" fill={"url(#" + iris + ")"} />
          <ellipse cx="153" cy="111" rx="7" ry="11" fill={"url(#" + iris + ")"} />
          <ellipse cx="102" cy="106" rx="2.5" ry="4" fill="#fff" /><ellipse cx="155" cy="106" rx="2.5" ry="4" fill="#fff" />
          <path d="M82 91q15-10 31-2m18 0q16-8 31 2" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
          <path d="M119 129l-2 4h4" stroke="#d98d74" strokeWidth="2" strokeLinecap="round" />
          <path d={body.face === "happy" ? "M108 143q12 13 24 0" : body.face === "asleep" ? "M109 143q11 5 22 0" : "M110 143q10 7 20 0"}
            stroke="#713b52" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path className="a-locks" d="M60 105C39 62 70 22 117 22c53-7 88 31 65 84q-10-26-26-38-2 22-17 31 3-19-5-30-13 25-35 29 5-15 2-24-12 19-27 25 4-12 1-20-10 12-15 26z"
            fill={"url(#" + hair + ")"} {...outline} />
          <path d="M74 68l14-14 5 8 16-19 5 11 17-13 5 11 19-7 4 11 15 4-18 1-8-6-4 10-16-5-7 10-13-8-11 13-5-9-13 13z"
            fill="#a99cff" opacity=".75" />
          <path d="M53 116C43 42 197 42 187 116" stroke="#0b0a18" strokeWidth="10" fill="none" />
          <path d="M53 116C43 42 197 42 187 116" stroke={clothes.trim} strokeWidth="3.5" fill="none" />
          <rect x="44" y="105" width="19" height="37" rx="8" fill="#171329" stroke={clothes.trim} strokeWidth="3" />
          <rect x="177" y="105" width="19" height="37" rx="8" fill="#171329" stroke={clothes.trim} strokeWidth="3" />
          <circle cx="53.5" cy="123.5" r="4" fill="#a99cff" /><circle cx="186.5" cy="123.5" r="4" fill="#a99cff" />
          <path d="M119 24q-8-27 24-22-17 7-12 24" fill="#20183f" stroke={INK} strokeWidth="2" />
        </g>
      </g>
      {seated && <>
        <Leg side="left" limb={body.legs[0]} trousers={clothes.trousers} shoe={clothes.shoe} sole={clothes.sole} />
        <Leg side="right" limb={body.legs[1]} trousers={clothes.trousers} shoe={clothes.shoe} sole={clothes.sole} />
      </>}
      <g className="a-arms">
        <Arm side="left" limb={leftArm} coat={clothes.coat} trim={clothes.trim} />
        <Arm side="right" limb={body.arms[1]} coat={clothes.coat} trim={clothes.trim} />
      </g>
      <FrontEffects pose={pose} />
    </g>
  </svg>;
}
