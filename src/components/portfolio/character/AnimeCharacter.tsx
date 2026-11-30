import { useId } from "react";
import { seasonStyle, type Season, type SeasonStyle } from "@/lib/season";

const INK = "#241c2e";
const SKIN = "#ffd9bd";
const SKIN_SHADE = "#e9a98c";

type Outfit = {
  sleeve: string;
  longSleeve: boolean;
  hand: string;
  trousers: string;
  shorts: boolean;
  shoe: string;
  sole: string;
};

const OUTFITS: Record<ReturnType<typeof seasonStyle>, Outfit> = {
  spring: { sleeve: "#ffe8f3", longSleeve: false, hand: SKIN, trousers: "#6b8fbd", shorts: true, shoe: "#e78ebc", sole: "#fff8ee" },
  autumn: { sleeve: "#d9773b", longSleeve: true, hand: SKIN, trousers: "#68482f", shorts: false, shoe: "#8a5537", sole: "#f3dfbf" },
  summer: {
    sleeve: "#fff3df",
    longSleeve: false,
    hand: SKIN,
    trousers: "#2d7f9d",
    shorts: true,
    shoe: "#ff7a59",
    sole: "#fff8ee",
  },
  rain: {
    sleeve: "#f6c63f",
    longSleeve: true,
    hand: SKIN,
    trousers: "#27465e",
    shorts: false,
    shoe: "#238b86",
    sole: "#155855",
  },
  winter: {
    sleeve: "#3d5c96",
    longSleeve: true,
    hand: "#e4535f",
    trousers: "#252d4b",
    shorts: false,
    shoe: "#6a4334",
    sole: "#e9eefb",
  },
};

function Leg({ side, outfit }: { side: "left" | "right"; outfit: Outfit }) {
  const x = side === "left" ? 105 : 135;
  return (
    <g className={`c-leg c-leg-${side}`}>
      {outfit.shorts ? (
        <>
          <path d={`M${x} 236V304`} stroke={SKIN} strokeWidth="17" strokeLinecap="round" />
          <path d={`M${x} 232V262`} stroke={outfit.trousers} strokeWidth="25" />
        </>
      ) : (
        <path d={`M${x} 234V303`} stroke={outfit.trousers} strokeWidth="22" strokeLinecap="round" />
      )}
      <path
        d={`M${x - 13} 301q13-7 26 0l4 13q1 8-7 8h-20q-8 0-7-8z`}
        fill={outfit.shoe}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d={`M${x - 15} 318h30`} stroke={outfit.sole} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

function Arm({ side, outfit }: { side: "left" | "right"; outfit: Outfit }) {
  const d = side === "left" ? "M93 174L74 226" : "M147 174L166 226";
  const short = side === "left" ? "M93 174L85 196" : "M147 174L155 196";
  const hand = side === "left" ? 71 : 169;
  return (
    <g className={`c-arm c-arm-${side}`}>
      <path d={d} stroke={INK} strokeWidth="21" strokeLinecap="round" />
      <path
        d={d}
        stroke={outfit.longSleeve ? outfit.sleeve : SKIN}
        strokeWidth="16"
        strokeLinecap="round"
      />
      {!outfit.longSleeve && (
        <path d={short} stroke={outfit.sleeve} strokeWidth="20" strokeLinecap="round" />
      )}
      <circle cx={hand} cy="235" r="10" fill={outfit.hand} stroke={INK} strokeWidth="2.5" />
    </g>
  );
}

function Torso({ season }: { season: SeasonStyle }) {
  const line = { stroke: INK, strokeWidth: 2.5, strokeLinejoin: "round" as const };
  if (season === "spring") return <g>
    <path d="M96 164q24-9 48 0l12 80q-36 12-72 0z" fill="#ffe8f3" {...line}/>
    <path d="M92 205q28 8 56 0l3 12q-31 9-62 0z" fill="#b68bd7"/>
    <path d="M106 163q14 17 28 0" fill="#8b76bd" {...line}/>
    <circle cx="104" cy="188" r="4" fill="#f18ab8"/><circle cx="137" cy="193" r="4" fill="#f18ab8"/>
  </g>;
  if (season === "summer") return <g>
    <path d="M96 164q24-9 48 0l10 76q-34 11-68 0z" fill="#fff3df" {...line}/>
    <path d="M91 202q29 8 58 0l2 13q-31 9-62 0z" fill="#ff7a59"/>
    <path d="M106 163q14 17 28 0" fill="#2d7f9d" {...line}/><circle cx="132" cy="188" r="6" fill="#ffc94a"/>
  </g>;
  if (season === "rain") return <g>
    <path d="M95 163q25-9 50 0l17 98q-42 14-84 0z" fill="#f6c63f" {...line}/>
    <path d="M120 168v95" stroke="#a97c13" strokeWidth="2.5"/>
    {[190,212,234].map(y=><circle key={y} cx="127" cy={y} r="3.5" fill="#7a5a10"/>)}
    <path d="M92 226h18m20 0h18" stroke="#a97c13" strokeWidth="3" strokeLinecap="round"/><path d="M104 162l16 18 16-18" fill="#ffe08a" {...line}/>
  </g>;
  if (season === "autumn") return <g>
    <path d="M95 163q25-9 50 0l15 100q-40 13-80 0z" fill="#d9773b" {...line}/>
    <path d="M120 174v88" stroke="#8a4d25" strokeWidth="3"/>
    <path d="M92 202q28 8 56 0" stroke="#f2c38b" strokeWidth="5"/>
    {[194,218,242].map(y=><circle key={y} cx="111" cy={y} r="4" fill="#f5d39a"/>)}
    <path d="M104 162l16 18 16-18" fill="#f5d39a" {...line}/>
  </g>;
  return <g>
    <path d="M95 163q25-9 50 0l15 104q-40 13-80 0z" fill="#3d5c96" {...line}/>
    <path d="M120 176v96" stroke="#1f3358" strokeWidth="2.5"/>
    {[198,220,242].map(y=><circle key={y} cx="111" cy={y} r="4" fill="#e9eefb"/>)}
    <path d="M84 257q36 11 72 0" stroke="#e9eefb" strokeWidth="7" fill="none"/>
  </g>;
}

function Headwear({ season }: { season: SeasonStyle }) {
  if (season === "spring") return <g>
    <path d="M76 59q44-22 88 0" stroke="#9f76bd" strokeWidth="5" strokeLinecap="round"/>
    {[[82,53],[100,44],[120,40],[140,44],[158,53]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="6" fill={i%2?"#f7a8cf":"#f3d77b"}/><circle cx={x} cy={y} r="2" fill="#fff4fa"/></g>)}
  </g>;
  if (season === "summer") return <g>
    <path d="M85 54C84 6 156 6 155 54z" fill="#f4c866" stroke={INK} strokeWidth="2.5"/>
    <path d="M87 42q33 9 66 0l2 11q-35 9-70 0z" fill="#e8604c"/>
    <ellipse cx="120" cy="55" rx="70" ry="10" fill="#f4c866" stroke={INK} strokeWidth="2.5"/>
  </g>;
  if (season === "autumn") return <g>
    <path d="M70 62C66 12 174 12 170 62q-50-17-100 0z" fill="#b85b32" stroke={INK} strokeWidth="2.5"/>
    <path d="M69 52q51-18 102 0l1 12q-52-16-104 0z" fill="#e69b45" stroke={INK} strokeWidth="2.5"/>
  </g>;
  if (season === "winter") return <g>
    <circle cx="120" cy="14" r="13" fill="#eef3ff" stroke={INK} strokeWidth="2.5"/>
    <path d="M70 62C66 6 174 6 170 62q-50-17-100 0z" fill="#e4535f" stroke={INK} strokeWidth="2.5"/>
    <path d="M69 52q51-18 102 0l1 15q-52-16-104 0z" fill="#f4848d" stroke={INK} strokeWidth="2.5"/>
    <path d="M86 49v11m17-15v11m17-13v11m17-9v11m17-7v11" stroke="#c53f4c" strokeWidth="3"/>
  </g>;
  return null;
}

/** Original anime-style character. Decorative: callers hide it from assistive tech. */
export function AnimeCharacter({ season }: { season: Season }) {
  const uid = useId().replace(/[^a-zA-Z0-9-]/g, "");
  const iris = `iris-${uid}`;
  const hair = `hair-${uid}`;
  const visual = seasonStyle(season);
  const outfit = OUTFITS[visual];

  return (
    <svg
      viewBox="0 0 240 336"
      className="anime size-full overflow-visible"
      data-outfit={visual}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={iris} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#14234a" />
          <stop offset=".55" stopColor="#2477b8" />
          <stop offset="1" stopColor="#7cf0ee" />
        </linearGradient>
        <linearGradient id={hair} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#4a3b6b" />
          <stop offset=".5" stopColor="#292039" />
          <stop offset="1" stopColor="#171221" />
        </linearGradient>
      </defs>

      <ellipse cx="120" cy="325" rx="55" ry="7" fill="#000" opacity=".28" />

      {visual === "rain" && (
        <g className="c-umbrella">
          <path
            d="M2 88C4 20 130 2 150 66q-17-11-33-1-17-9-37 4-18-8-39 9-18-7-39 10z"
            fill="#8fe3ee"
            fillOpacity=".4"
            stroke="#c9fbff"
            strokeWidth="2.5"
          />
          <path
            d="M72 38L71 235q0 13-11 11"
            stroke="#dcefff"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      )}

      <g className="c-legs">
        <Leg side="left" outfit={outfit} />
        <Leg side="right" outfit={outfit} />
      </g>

      <g className="c-upper">
        {visual === "rain" && (
          <path d="M80 142q-8 48 40 42 48 6 40-42z" fill="#e0ac22" stroke={INK} strokeWidth="2.5" />
        )}
        <path d="M110 142h20v28h-20z" fill={SKIN_SHADE} />
        <Torso season={visual} />
        <Arm side="left" outfit={outfit} />
        <Arm side="right" outfit={outfit} />
        {visual === "winter" && (
          <g stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
            <path className="c-scarf" d="M133 166l22 6-4 51-9-6-9 6z" fill="#d84653" />
            <path d="M90 152q30 19 60 0l4 16q-34 22-68 0z" fill="#e4535f" />
          </g>
        )}

        <g className="c-head">
          <g className="c-hair-back">
            <path
              d="M64 104C46 52 78 14 120 18c46-5 76 36 56 86l13 28-23-10-1 25-17-19H93l-18 19v-25l-24 10z"
              fill={`url(#${hair})`}
              stroke={INK}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </g>
          <g className="c-face">
            <g fill={SKIN} stroke={INK} strokeWidth="2.5">
              <ellipse cx="73" cy="104" rx="8" ry="12" />
              <ellipse cx="167" cy="104" rx="8" ry="12" />
              <path d="M73 86c0-32 20-48 47-48s47 16 47 48c0 34-21 55-47 66-26-11-47-32-47-66z" />
            </g>
          </g>
          <g className="c-features">
            <g opacity=".5" fill="#ff7f8e">
              <ellipse cx="87" cy="121" rx="9" ry="4.5" />
              <ellipse cx="153" cy="121" rx="9" ry="4.5" />
            </g>
            <g stroke="#3a2c49" strokeWidth="3" strokeLinecap="round">
              <path className="c-brow" d="M87 79q11-6 22-1" />
              <path className="c-brow" d="M131 78q11-5 22 1" />
            </g>
            <g className="c-eyes-open">
              {[99, 141].map((x) => (
                <g key={x} className="c-eye">
                  <path d={`M${x - 13} 96q13-17 26 0 1 26-13 26t-13-26z`} fill="#fff" />
                  <g className="c-iris">
                    <ellipse cx={x} cy="104" rx="9.5" ry="14" fill={`url(#${iris})`} />
                    <ellipse cx={x} cy="103" rx="4.5" ry="7" fill="#10162e" />
                    <circle cx={x + 3.5} cy="96.5" r="3.6" fill="#fff" />
                    <circle cx={x - 3.5} cy="111" r="1.9" fill="#fff" />
                  </g>
                  <path
                    d={`M${x - 15} 96q15-20 30-1`}
                    stroke={INK}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </g>
              ))}
            </g>
            <g className="c-eyes-happy" stroke={INK} strokeWidth="4.5" strokeLinecap="round">
              <path d="M86 108q13-19 26 0" />
              <path d="M128 108q13-19 26 0" />
            </g>
            <path d="M120 114l-2 6h4" stroke={SKIN_SHADE} strokeWidth="2" strokeLinecap="round" />
            <path
              className="c-mouth-smile"
              d="M110 130q10 9 20 0"
              stroke="#8b3f4d"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <g className="c-mouth-open">
              <path
                d="M107 127q13 4 26 0-2 18-13 18t-13-18z"
                fill="#8b3042"
                stroke={INK}
                strokeWidth="2"
              />
              <path d="M113 140q7-6 14 0-7 7-14 0z" fill="#ff8b93" />
            </g>
          </g>
          <g className="c-bangs">
            <path
              d="M70 100C58 52 86 26 122 27c40-3 62 28 48 74q-4-20-16-31 0 15-10 24-1-19-14-30-6 18-27 27 5-12 2-22-11 15-24 19 0-8 4-13-11 9-15 25z"
              fill={`url(#${hair})`}
              stroke={INK}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M88 52q22-19 50-14"
              stroke="#9d86d6"
              strokeWidth="4"
              strokeLinecap="round"
              opacity=".65"
            />
          </g>
          {visual === "rain" && (
            <path
              className="c-ahoge"
              d="M118 29q-4-25 24-23-17 6-12 23z"
              fill="#292039"
              stroke={INK}
              strokeWidth="2"
            />
          )}
          <g className="c-hat">
            <Headwear season={visual} />
          </g>
        </g>
      </g>
    </svg>
  );
}
