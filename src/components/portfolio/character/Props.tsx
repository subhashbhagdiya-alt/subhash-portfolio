import type { Pose } from "./poses";

const INK = "#231a33";
const STAR = "M0-12l3.5 8 8.5 1-6.500 6 2 9-7.500-4.500-7.500 4.500 2-9-6.500-6 8.500-1z";
const SPARK =
  "M0-9l2.500 6.500 6.500 2.500-6.500 2.500-2.500 6.500-2.500-6.500-6.500-2.500 6.500-2.500z";

function Sparkle({ x, y, size = 1, fill = "#fff6b8" }: Spot & { size?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path className="a-twinkle" d={SPARK} fill={fill} />
    </g>
  );
}
type Spot = { x: number; y: number };

/** Effects behind the body: magic circle, flying cloud and speed lines. */
export function BackEffects({ pose }: { pose: Pose }) {
  if (pose === "cast")
    return (
      <g transform="translate(206 112)">
        <g className="a-circle" stroke="#8ff6ff" strokeWidth="2.500">
          <circle r="44" strokeDasharray="14 6" />
          <circle r="34" />
          <path d="M0-34L29.400 17H-29.400zM0 34L-29.400-17H29.400z" />
        </g>
      </g>
    );
  if (pose === "fly")
    return (
      <g className="a-cloud">
        <path
          d="M42 318q-8-22 20-22 8-22 38-14 18-18 42-2 30-8 36 14 28 0 22 24-4 14-30 12H68q-24 2-26-12z"
          fill="#f4fbff"
          stroke={INK}
          strokeWidth="2.600"
        />
        <path d="M62 318q10 8 26 2m60 2q14 6 26-2" stroke="#9cc9ee" strokeWidth="3" />
      </g>
    );
  if (pose === "run")
    return (
      <path
        className="a-speed"
        d="M-6 150h40M-18 196h52M2 244h34M-10 288h44"
        stroke="#d9f4ff"
        strokeWidth="4"
        strokeLinecap="round"
      />
    );
  return null;
}

/** Things held in the hands and effects in front of the body. */
export function FrontEffects({ pose }: { pose: Pose }) {
  if (pose === "cast")
    return (
      <g>
        <path d="M180 170L206 114" stroke={INK} strokeWidth="9" strokeLinecap="round" />
        <path d="M180 170L206 114" stroke="#c98b52" strokeWidth="4.500" strokeLinecap="round" />
        <g transform="translate(209 108)">
          <path className="a-star" d={STAR} fill="#ffe14d" stroke={INK} strokeWidth="2.500" />
        </g>
        <Sparkle x={232} y={78} />
        <Sparkle x={178} y={84} size={0.7} fill="#ff9fd2" />
        <Sparkle x={236} y={140} size={0.8} fill="#8ff6ff" />
      </g>
    );
  if (pose === "fix")
    return (
      <g>
        <g className="a-tool">
          <path
            d="M178 202l26-34q-6-14 6-22l3 13 11 4 8-10q6 14-6 24-7 6-16 3l-21 33q-9 6-11-11z"
            fill="#cfd8e6"
            stroke={INK}
            strokeWidth="2.600"
            strokeLinejoin="round"
          />
        </g>
        <Sparkle x={232} y={134} fill="#ffd23f" />
        <Sparkle x={202} y={126} size={0.7} />
        <path d="M44 84q-12 20 0 22t0-22z" fill="#8fdcff" stroke={INK} strokeWidth="2" />
      </g>
    );
  if (pose === "dance")
    return (
      <g fill="#ffe14d" stroke={INK} strokeWidth="2">
        <path className="a-note" d="M204 96v-34l22-6v32a9 7 0 1 1-5-6V66l-12 3v33a9 7 0 1 1-5-6z" />
        <g transform="translate(14 70)">
          <path className="a-note a-late" d="M14 30V0l12 8v8l-7-4v22a9 7 0 1 1-5-4z" />
        </g>
      </g>
    );
  if (pose === "sleep")
    return (
      <g stroke="#e4f3ff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path className="a-zed" d="M190 76h18l-18 18h18" />
        <path className="a-zed a-late" d="M212 42h14l-14 14h14" />
        <path className="a-zed a-later" d="M230 16h10l-10 10h10" />
      </g>
    );
  if (pose === "surprise")
    return (
      <g stroke={INK} strokeWidth="2.600" fill="#ffe14d" strokeLinejoin="round">
        <path d="M208 28h18l-6 46h-8z" />
        <circle cx="216" cy="90" r="8" />
        <path d="M22 66l20 12M16 96h22M32 40l16 20" stroke="#ffe14d" strokeWidth="5" />
      </g>
    );
  if (pose === "cheer" || pose === "jump" || pose === "wink")
    return (
      <g>
        <Sparkle x={28} y={74} />
        <Sparkle x={214} y={64} size={1.3} fill="#ff9fd2" />
        <Sparkle x={218} y={226} size={0.8} fill="#8ff6ff" />
      </g>
    );
  return null;
}

export function Umbrella() {
  return (
    <g className="a-umbrella">
      <path d="M67 204L30 20" stroke={INK} strokeWidth="8" strokeLinecap="round" />
      <path d="M67 204L30 20" stroke="#e4f1ff" strokeWidth="3.500" strokeLinecap="round" />
      <path
        transform="translate(-28 -20)"
        d="M-30 70C-24-18 108-34 146 36q-22-10-42 3-20-9-44 8-22-9-46 12-20-6-44 11z"
        fill="#8fe6ee"
        fillOpacity=".72"
        stroke={INK}
        strokeWidth="2.600"
        strokeLinejoin="round"
      />
      <path
        transform="translate(-28 -20)"
        d="M60 4Q30 20 14 59M60 4q4 18 0 43M60 4q30 8 44 35"
        stroke="#fff"
        strokeWidth="2"
      />
    </g>
  );
}
