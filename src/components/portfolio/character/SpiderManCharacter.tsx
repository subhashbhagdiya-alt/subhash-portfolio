import { useId } from "react";
import type { Ritu } from "@/lib/season";
import { HIPS, POSES, SHOULDERS, taper, type Limb, type Pose } from "./poses";

const INK = "#101426";
const RED = "#b91f35";
const BLUE = "#142d68";
const outline = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const };

function WebLines({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} fill="none" stroke="#f4c7cb" strokeWidth="1.15" opacity=".58">
    <path d="M-30-22L0 0 30-22M-35 0L0 0 35 0M-28 22L0 0 28 22M0-35V35M-25-25L25 25M25-25L-25 25" />
    <path d="M-23-13Q0-22 23-13M-29 0Q0-10 29 0M-22 14Q0 6 22 14" />
  </g>;
}

function SpiderLimb({ side, limb, from, width = 20 }: { side: "left" | "right"; limb: Limb; from: [number, number]; width?: number }) {
  const [x, y] = limb.end;
  return <g className={`a-arm a-arm-${side}`} style={{ transformOrigin: `${from[0]}px ${from[1]}px` }}>
    <path d={taper(from, limb.bend, limb.end, width, 13)} fill={RED} {...outline} />
    <path d={`M${from[0]} ${from[1]} Q${limb.bend[0]} ${limb.bend[1]} ${x} ${y}`} fill="none" stroke="#f3a4ad" strokeWidth="1.1" opacity=".65" />
    <path d={`M${from[0]-7} ${from[1]+5}L${limb.bend[0]-5} ${limb.bend[1]+5}M${from[0]+7} ${from[1]-5}L${limb.bend[0]+5} ${limb.bend[1]-5}`} stroke="#f4c7cb" strokeWidth="1" opacity=".7" />
    <g transform={`translate(${x} ${y})`}>
      <circle r="8" fill={RED} stroke={INK} strokeWidth="2.4" />
      <path d="M-5-3L5 3M-5 3L5-3" stroke="#f4c7cb" strokeWidth="1" opacity=".8" />
    </g>
  </g>;
}

function SpiderLeg({ side, limb }: { side: "left" | "right"; limb: Limb }) {
  const hip = HIPS[side];
  const [x, y] = limb.end;
  return <g className={`a-leg a-leg-${side}`} style={{ transformOrigin: `${hip[0]}px ${hip[1]}px` }}>
    <path d={taper(hip, limb.bend, limb.end, 22, 15)} fill={BLUE} {...outline} />
    <path d={`M${hip[0]} ${hip[1]} Q${limb.bend[0]} ${limb.bend[1]} ${x} ${y}`} fill="none" stroke="#6d8bd0" strokeWidth="1.4" opacity=".7" />
    <path d={`M${limb.bend[0]-6} ${limb.bend[1]}l12 0`} stroke="#d7e3ff" strokeWidth="1.1" opacity=".65" />
    <g transform={`translate(${x} ${y})`}>
      <path d="M-14 2q2-13 14-12t14 11q3 13-7 14H-8q-10-1-6-13z" fill={BLUE} {...outline} />
      <path d="M-12 12h24" stroke="#a7c1ff" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M-8-3l16 8M8-3L-8 8" stroke="#dbe6ff" strokeWidth="1" opacity=".65" />
    </g>
  </g>;
}

/** Original SVG fan-art take on Spider-Man; preserves the portfolio character pose API. */
export function SpiderManCharacter({ ritu: _ritu, pose = "idle" }: { ritu: Ritu; pose?: Pose }) {
  const uid = useId().replace(/[^a-zA-Z0-9-]/g, "");
  const red = `spider-red-${uid}`;
  const blue = `spider-blue-${uid}`;
  const body = POSES[pose];
  return <svg viewBox="0 0 240 336" className="anime size-full overflow-visible" data-character="marvel-spider-man"
    data-pose={pose} fill="none" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={red} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ed5362"/><stop offset=".55" stopColor="#c21f3a"/><stop offset="1" stopColor="#7e102b"/></linearGradient>
      <linearGradient id={blue} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#31569a"/><stop offset="1" stopColor="#101d49"/></linearGradient>
      <radialGradient id={`spider-lens-${uid}`}><stop stopColor="#fff"/><stop offset="1" stopColor="#cce7ff"/></radialGradient>
    </defs>
    <ellipse className="a-shadow" cx="120" cy="324" rx="58" ry="7" fill="#000" opacity=".28"/>
    <g className="a-body">
      <SpiderLeg side="left" limb={body.legs[0]}/>
      <SpiderLeg side="right" limb={body.legs[1]}/>
      <g className="a-upper">
        <path d="M82 187q-2-19 17-24h42q19 5 17 24l13 47q-51 20-102 0z" fill={`url(#${red})`} {...outline}/>
        <path d="M91 188q29-24 58 0l-7 18q-22-11-44 0z" fill={`url(#${blue})`} stroke={INK} strokeWidth="2.5"/>
        <path d="M93 220q27 15 54 0l8 16q-35 16-70 0z" fill={`url(#${blue})`} stroke={INK} strokeWidth="2"/>
        <WebLines x={120} y={211} scale={.9}/>
        <path d="M120 190l-10 17 10 8 10-8z" fill="#171a2d" stroke="#f3a4ad" strokeWidth="1.5"/>
        <path d="M120 199l-5 9m5-9 5 9m-5-9v19" stroke="#f3a4ad" strokeWidth="1.2"/>
        <g className="a-head">
          <path d="M60 104c0-39 25-58 60-58s60 19 60 58c0 31-12 53-34 66q-14 9-26 9t-26-9c-22-13-34-35-34-66z" fill={`url(#${red})`} {...outline}/>
          <path d="M68 92Q120 35 172 92M62 112Q120 70 178 112M66 135Q120 99 174 135M78 157Q120 130 162 157" fill="none" stroke="#f3a4ad" strokeWidth="1.25" opacity=".8"/>
          <path d="M120 47V172M90 52L120 102 150 52M65 77L120 123 175 77M60 112L120 143 180 112" fill="none" stroke="#f3a4ad" strokeWidth="1.15" opacity=".7"/>
          <path d="M83 103q14-15 29-7l-8 22q-12 8-24-2z" fill={`url(#spider-lens-${uid})`} stroke={INK} strokeWidth="3" />
          <path d="M128 96q15-8 29 7l3 13q-12 10-24 2z" fill={`url(#spider-lens-${uid})`} stroke={INK} strokeWidth="3" />
          <path d="M86 103q12-10 22-5M132 98q10-5 21 5" stroke="#fff" strokeWidth="2" opacity=".9"/>
        </g>
      </g>
      <SpiderLimb side="left" limb={body.arms[0]} from={SHOULDERS.left} width={23}/>
      <SpiderLimb side="right" limb={body.arms[1]} from={SHOULDERS.right} width={23}/>
      <g transform="translate(120 232)" opacity=".9">
        <path d="M-13 0q13-13 26 0-13 13-26 0z" fill="#12172a" stroke="#f3a4ad" strokeWidth="1.5"/>
        <path d="M-8 0h16M0-8v16" stroke="#f3a4ad" strokeWidth="1"/>
      </g>
    </g>
  </svg>;
}
