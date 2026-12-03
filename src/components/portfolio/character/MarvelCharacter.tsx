import { useEffect, useState } from "react";
import type { Ritu } from "@/lib/season";
import { HIPS, POSES, SHOULDERS, taper, type Pose } from "./poses";

export type MarvelHero = {
  id: string; name: string; suit: string; shade: string; accent: string;
  power: string; emblem: string; head: "mask" | "helmet" | "cowl" | "hood";
  action: string; line: string;
};
const HEROES: MarvelHero[] = [
  { id:"spider-man", name:"Spider-Man", suit:"#c9233d", shade:"#142d68", accent:"#f4d5d8", power:"web", emblem:"spider", head:"mask", action:"Web-slinging", line:"Friendly neighbourhood hero" },
  { id:"iron-man", name:"Iron Man", suit:"#a91f2b", shade:"#d6a43b", accent:"#63eaff", power:"repulsor", emblem:"arc", head:"helmet", action:"Repulsor blast", line:"Powered armour online" },
  { id:"hulk", name:"Hulk", suit:"#43853e", shade:"#344b35", accent:"#a6ef75", power:"gamma", emblem:"gamma", head:"cowl", action:"Gamma smash", line:"Hulk smash!" },
  { id:"thor", name:"Thor", suit:"#345b9b", shade:"#aab6cb", accent:"#ffe58a", power:"lightning", emblem:"rune", head:"helmet", action:"Lightning strike", line:"God of Thunder" },
  { id:"captain-america", name:"Captain America", suit:"#24518f", shade:"#a82d3e", accent:"#e6f0ff", power:"shield", emblem:"star", head:"cowl", action:"Shield throw", line:"Avenger, assemble" },
  { id:"doctor-strange", name:"Doctor Strange", suit:"#26334d", shade:"#a82f35", accent:"#ffb34c", power:"mystic", emblem:"eye", head:"hood", action:"Mystic portal", line:"Master of the mystic arts" },
  { id:"black-panther", name:"Black Panther", suit:"#171827", shade:"#30334b", accent:"#b99aff", power:"vibranium", emblem:"claw", head:"mask", action:"Vibranium pulse", line:"Wakanda forever" },
  { id:"wolverine", name:"Wolverine", suit:"#d6a62d", shade:"#244f91", accent:"#e8f3ff", power:"claws", emblem:"x", head:"cowl", action:"Adamantium claws", line:"The best there is" },
  { id:"scarlet-witch", name:"Scarlet Witch", suit:"#8d203b", shade:"#321c39", accent:"#ff6a83", power:"chaos", emblem:"rune", head:"hood", action:"Chaos magic", line:"Reality bends" },
  { id:"captain-marvel", name:"Captain Marvel", suit:"#183c79", shade:"#b52c43", accent:"#ffe17b", power:"cosmic", emblem:"star", head:"cowl", action:"Photon burst", line:"Higher, further, faster" },
  { id:"loki", name:"Loki", suit:"#315d4b", shade:"#b59a43", accent:"#8dffbd", power:"illusion", emblem:"horns", head:"helmet", action:"Illusion trick", line:"God of Mischief" },
  { id:"deadpool", name:"Deadpool", suit:"#b51e31", shade:"#191b28", accent:"#f2e7df", power:"katanas", emblem:"skull", head:"mask", action:"Dual blade flourish", line:"Maximum effort" },
];

let pageHero: MarvelHero | null = null;
const listeners = new Set<() => void>();
function getPageHero() {
  if (!pageHero) {
    let previous: string | null = null;
    try {
      if (typeof window !== "undefined") previous = window.sessionStorage.getItem("portfolio-marvel-hero");
    } catch { /* storage may be unavailable */ }
    const choices = HEROES.filter((item) => item.id !== previous);
    pageHero = choices[Math.floor(Math.random() * choices.length)] ?? HEROES[0]!;
    try {
      if (typeof window !== "undefined") window.sessionStorage.setItem("portfolio-marvel-hero", pageHero.id);
    } catch { /* storage may be unavailable */ }
  }
  return pageHero;
}
export function useMarvelHero() {
  const [hero, setHero] = useState<MarvelHero>(HEROES[0]!);
  useEffect(() => {
    const sync = () => setHero(getPageHero());
    listeners.add(sync);
    sync();
    return () => { listeners.delete(sync); };
  }, []);
  return hero;
}

const SIGNATURE_POSES: Record<string, Partial<Record<Pose, Pose>>> = {
  "spider-man": { cast: "fly", cheer: "jump", fix: "cast" },
  "iron-man": { cast: "fly", cheer: "cast", fix: "point" },
  hulk: { cast: "cheer", wink: "run", fix: "jump" },
  thor: { cast: "cast", cheer: "jump", fix: "cast" },
  "captain-america": { cast: "point", cheer: "cheer", fix: "run" },
  "doctor-strange": { cast: "cast", cheer: "wink", fix: "cast" },
  "black-panther": { cast: "run", cheer: "jump", fix: "run" },
  wolverine: { cast: "run", cheer: "cheer", fix: "run" },
  "scarlet-witch": { cast: "cast", cheer: "cast", fix: "wink" },
  "captain-marvel": { cast: "fly", cheer: "jump", fix: "fly" },
  loki: { cast: "cast", cheer: "wink", fix: "dance" },
  deadpool: { cast: "run", cheer: "dance", fix: "wink" },
};
function PowerFX({ hero, pose }: { hero: MarvelHero; pose: Pose }) {
  const active = pose === "cast" || pose === "cheer" || pose === "jump" || pose === "fly" || pose === "run";
  return <g className={`marvel-power power-${hero.power}`} data-active={active || undefined}>
    {hero.power === "web" && <g fill="none" stroke="#e9f3ff" strokeWidth="2"><path d="M120 194L38 116M120 194L202 116M120 194L120 85M120 194L52 194M120 194L188 194M120 194L66 258M120 194L174 258"/><path d="M62 138Q120 110 178 138M48 166Q120 140 192 166M52 220Q120 248 188 220" /></g>}
    {hero.power === "repulsor" && <g fill="none" stroke={hero.accent} strokeWidth="3"><circle cx="66" cy="215" r="19"/><circle cx="66" cy="215" r="11"/><circle cx="174" cy="215" r="19"/><circle cx="174" cy="215" r="11"/><path d="M66 215L28 195M174 215l38-20" strokeWidth="5"/></g>}
    {hero.power === "gamma" && <g fill="none" stroke={hero.accent} strokeWidth="4"><path d="M54 104Q22 172 58 252M186 104q32 68-4 148"/><path d="M62 256l-24 20m140-20 24 20M82 94l-12-24m88 24 12-24"/></g>}
    {hero.power === "lightning" && <g fill="none" stroke={hero.accent} strokeWidth="5" strokeLinejoin="round"><path d="M164 65l-36 77h27l-40 88 9-69H99l39-96z"/><path d="M42 150l-18 38h18l-16 40" strokeWidth="3"/></g>}
    {hero.power === "shield" && <g fill="none" stroke={hero.accent} strokeWidth="4"><circle cx="120" cy="214" r="39"/><circle cx="120" cy="214" r="27"/><circle cx="120" cy="214" r="14"/><path d="M120 202l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill={hero.accent}/></g>}
    {hero.power === "mystic" && <g fill="none" stroke={hero.accent} strokeWidth="4"><ellipse cx="120" cy="204" rx="67" ry="45"/><ellipse cx="120" cy="204" rx="50" ry="32"/><path d="M120 146v-22m0 160v-22M53 204H31m158 0h-22M76 160l-15-15m118 118-15-15m0-88 15-15m-118 118 15-15"/></g>}
    {hero.power === "vibranium" && <g fill="none" stroke={hero.accent} strokeWidth="3"><path d="M120 170l43 22v42l-43 24-43-24v-42z"/><path d="M120 184l30 15v28l-30 17-30-17v-28z"/><path d="M120 170v88M77 192l86 42M163 192l-86 42"/></g>}
    {hero.power === "claws" && <g fill="none" stroke={hero.accent} strokeWidth="5" strokeLinecap="round"><path d="M72 210l-30-49m31 53-9-63m17 63 12-57m63 53 30-49m-31 53 9-63m-17 63-12-57"/></g>}
    {hero.power === "chaos" && <g fill="none" stroke={hero.accent} strokeWidth="4"><circle cx="120" cy="207" r="50"/><path d="M120 143q-30 30 0 64t0 64M56 207q30-30 64 0t64 0M78 162q42 3 42 45t42 45M162 162q-42 3-42 45t-42 45"/></g>}
    {hero.power === "cosmic" && <g fill={hero.accent}><path d="M120 65l10 35 35 10-35 10-10 35-10-35-35-10 35-10z"/><path d="M40 205l7 22 22 7-22 7-7 22-7-22-22-7 22-7zM196 205l7 22 22 7-22 7-7 22-7-22-22-7 22-7z"/></g>}
    {hero.power === "illusion" && <g fill="none" stroke={hero.accent} strokeWidth="3"><path d="M120 84l15 28 32 5-23 22 6 32-30-15-30 15 6-32-23-22 32-5z"/><path d="M55 210q65-70 130 0-65 70-130 0zM70 210q50-48 100 0-50 48-100 0z"/></g>}
    {hero.power === "katanas" && <g fill="none" stroke={hero.accent} strokeWidth="5" strokeLinecap="round"><path d="M62 158l112 119M178 158L66 277"/><path d="M54 150l16 16m100-16 16 16" strokeWidth="9"/></g>}
    {active && <circle className="marvel-burst" cx="120" cy="205" r="75" fill="none" stroke={hero.accent} strokeWidth="3" />}
  </g>;
}

export function MarvelCharacter({ ritu, pose = "idle" }: { ritu: Ritu; pose?: Pose }) {
  const hero = useMarvelHero();
  const signaturePose = SIGNATURE_POSES[hero.id]?.[pose] ?? pose;
  const body = POSES[signaturePose];
  const left = SHOULDERS.left, right = SHOULDERS.right;
  const uid = hero.id;
  return <svg viewBox="0 0 240 336" className="anime marvel-character size-full overflow-visible"
    data-character={hero.id} data-hero={hero.name} data-power={hero.power} data-action={hero.action} data-line={hero.line} data-ritu={ritu} data-pose={pose} data-action-pose={signaturePose}
    fill="none" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={`suit-${uid}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor={hero.suit}/><stop offset="1" stopColor={hero.shade}/></linearGradient>
      <linearGradient id={`mask-${uid}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor={hero.suit}/><stop offset="1" stopColor={hero.shade}/></linearGradient>
    </defs>
    <ellipse className="a-shadow" cx="120" cy="324" rx="58" ry="7" fill="#000" opacity=".25"/>
    <PowerFX hero={hero} pose={pose}/>
    <g className="a-body">
      {body.legs.map((limb,i)=>{const side=i===0?"left":"right";const hip=HIPS[side];const [x,y]=limb.end;return <g key={side} className={`a-leg a-leg-${side}`} style={{transformOrigin:`${hip[0]}px ${hip[1]}px`}}>
        <path d={taper(hip,limb.bend,limb.end,23,16)} fill={hero.shade} stroke="#101426" strokeWidth="3"/>
        <path d={`M${x-14} ${y+2}q2-13 14-12t14 11q3 13-7 14h-15q-10-1-6-13z`} fill={hero.suit} stroke="#101426" strokeWidth="3"/>
      </g>;})}
      <g className="a-upper">
        <path d="M83 187q-2-20 18-25h38q20 5 18 25l13 48q-50 18-100 0z" fill={`url(#suit-${uid})`} stroke="#101426" strokeWidth="3"/>
        <path d="M94 187q26-22 52 0l-8 18q-18-10-36 0z" fill={hero.shade} stroke={hero.accent} strokeWidth="2.5"/>
        <path d="M120 197l-18 22 18 21 18-21z" fill={hero.accent} opacity=".9" stroke="#101426" strokeWidth="2"/>
        {hero.emblem==="star" && <path d="M120 202l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#fff"/>}
        {hero.emblem==="spider" && <g stroke="#f5dadd" strokeWidth="2" fill="none"><path d="M120 204v34m-14-28 14 9 14-9m-27 19 13-10 13 10m-20-3-8 8m22-8 8 8"/></g>}
        {hero.emblem==="arc" && <g fill="none" stroke="#a9f5ff" strokeWidth="3"><circle cx="120" cy="219" r="13"/><circle cx="120" cy="219" r="6"/></g>}
        {hero.emblem==="gamma" && <text x="120" y="226" textAnchor="middle" fill="#d8ffad" fontSize="22" fontWeight="900">H</text>}
        {hero.emblem==="rune" && <path d="M120 205v27m-10-18 20 0m-20 11 20 0" stroke="#fff0ad" strokeWidth="3"/>}
        {hero.emblem==="eye" && <path d="M101 220q19-20 38 0-19 20-38 0zm19-8v16" stroke="#ffdc9d" strokeWidth="2" fill="none"/>}
        {hero.emblem==="claw" && <path d="M108 209l12 24 12-24m-24 8 12 16 12-16" stroke="#e7ddff" strokeWidth="3" fill="none"/>}
        {hero.emblem==="x" && <path d="M106 207l28 26m0-26-28 26" stroke="#fff" strokeWidth="5"/>}
        {hero.emblem==="horns" && <path d="M106 210l-12-12m40 12 12-12" stroke="#f0d69a" strokeWidth="4" fill="none"/>}
        {hero.emblem==="skull" && <g fill="#f4e8e2"><circle cx="120" cy="216" r="10"/><path d="M114 224h12v8h-12z"/></g>}
      </g>
      <g className="a-head">
        <path d="M61 105c0-39 24-58 59-58s59 19 59 58c0 32-13 55-35 68q-12 8-24 8t-24-8c-22-13-35-36-35-68z" fill={`url(#mask-${uid})`} stroke="#101426" strokeWidth="3"/>
        {hero.head==="helmet" && <path d="M66 94Q120 35 174 94l-5 50q-49 38-98 0z" fill="none" stroke={hero.accent} strokeWidth="4"/>}
        {hero.head==="hood" && <path d="M55 115Q38 20 120 19q82 1 65 96l-16-20q-49-36-98 0z" fill={hero.shade} stroke="#101426" strokeWidth="3"/>}
        {hero.head==="cowl" && <path d="M62 92l-8-35 31 15q35-24 70 0l31-15-8 35" fill={hero.shade} stroke="#101426" strokeWidth="3"/>}
        {hero.head==="mask" && <path d="M68 88Q120 37 172 88M64 112Q120 76 176 112M75 146Q120 170 165 146" fill="none" stroke={hero.accent} strokeWidth="1.7" opacity=".8"/>}
        <path d="M82 105q14-16 29-7l-7 20q-12 8-24-1zM129 98q15-9 29 7l2 12q-12 9-24 1z" fill="#eaf6ff" stroke="#101426" strokeWidth="3"/>
        <path d="M89 104l15 8m31-8 15 8" stroke="#8ac9ff" strokeWidth="2"/>
        {hero.id==="loki" && <path d="M78 65Q47 9 89 34l31 23 31-23q42-25 11 31" stroke="#d5bb70" strokeWidth="8" fill="none"/>}
        {hero.id==="wolverine" && <path d="M80 72l-13-35 32 22m80 13 13-35-32 22" fill={hero.accent} stroke="#101426" strokeWidth="3"/>}
        <path d="M120 127v11m-10 7q10 7 20 0" stroke={hero.accent} strokeWidth="2.5" strokeLinecap="round"/>
      </g>
      {[{limb:body.arms[0],side:"left" as const,from:left},{limb:body.arms[1],side:"right" as const,from:right}].map(({limb,side,from})=><g key={side} className={`a-arm a-arm-${side}`} style={{transformOrigin:`${from[0]}px ${from[1]}px`}}>
        <path d={taper(from,limb.bend,limb.end,24,15)} fill={hero.suit} stroke="#101426" strokeWidth="3"/>
        <circle cx={limb.end[0]} cy={limb.end[1]} r="9" fill={hero.shade} stroke={hero.accent} strokeWidth="2"/>
      </g>)}
      {hero.power==="shield" && <g transform="translate(177 210)"><circle r="29" fill="#a92b3c" stroke="#d8e6ff" strokeWidth="3"/><circle r="20" fill="#fff" stroke="#24518f" strokeWidth="5"/><circle r="10" fill="#24518f"/><path d="M0-8l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#fff"/></g>}
      {hero.power==="katanas" && <g stroke="#e7edf7" strokeWidth="4" strokeLinecap="round"><path d="M60 190l-17-28m134 28 17-28"/></g>}
    </g>
  </svg>;
}

export const MARVEL_ROSTER = HEROES.map(({id,name,power,action,line})=>({id,name,power,action,line}));
