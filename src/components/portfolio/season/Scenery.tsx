import { useId } from "react";
import type { Ritu } from "@/lib/season";

function Pine({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-4 0h8v18h-8z" fill="#172036" />
      <path d="M0-92l26 34H14l22 30H20l24 30h-88l24-30h-16l22-30h-12z" fill="#1d3a55" />
      <path
        d="M0-92l26 34-14-5-12 7-12-7-14 5zM-14-58l14 9 14-9 12 16-14-4-12 8-12-8-14 4z"
        fill="#e8f2ff"
      />
    </g>
  );
}

const GREEN = ["#2f6b3c", "#35773f", "#418a45", "#5aa04e", "#ffb43c"];
const BLOSSOM = ["#c8588a", "#df71a2", "#f28dbb", "#ffb6d5", "#fff3c4"];
const AUTUMN = ["#8f3b22", "#b4521f", "#d9732a", "#f0a232", "#ffd27a"];

function Tree({ x, y, s, colors }: { x: number; y: number; s: number; colors: string[] }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-6 20L-3-40h8l3 60z" fill="#3b2418" />
      <g className="sway">
        <circle cx="-26" cy="-48" r="28" fill={colors[0]} />
        <circle cx="24" cy="-50" r="30" fill={colors[1]} />
        <circle cx="0" cy="-72" r="34" fill={colors[2]} />
        <circle cx="10" cy="-80" r="15" fill={colors[3]} />
        {[
          [-30, -40],
          [8, -52],
          [32, -38],
          [-8, -78],
        ].map(([cx, cy]) => (
          <ellipse key={`${cx}${cy}`} cx={cx} cy={cy} rx="4" ry="6" fill={colors[4]} />
        ))}
      </g>
    </g>
  );
}

const CLOUD = "M20 60q-20 0-18-18t24-16q2-24 32-24 22 0 30 18 10-10 28-5t18 21q24 0 22 14t-24 10z";

function Cloud({ className, fill }: { className: string; fill: string }) {
  return (
    <svg viewBox="0 0 160 64" className={`cloud ${className}`}>
      <path d={CLOUD} fill={fill} />
    </svg>
  );
}

const LAND: Record<Ritu, [string, string, string]> = {
  vasant: ["#5f4a6e", "#5d8a45", "#3f7a3d"],
  grishma: ["#6d4a2c", "#4f6f35", "#2f5a31"],
  varsha: ["#1d3d4b", "#16333b", "#0f252c"],
  sharad: ["#4a2f45", "#7a4a2a", "#5a3322"],
  hemant: ["#2c4a5c", "#4f7886", "#8fb4bd"],
  shishir: ["#31456e", "#7f9bcb", "#c9dbf6"],
};

/** Painted backdrop for each ritu. Purely decorative. */
export function Scenery({ ritu }: { ritu: Ritu }) {
  const id = `land-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;
  const [far, middle, front] = LAND[ritu];
  const cold = ritu === "shishir" || ritu === "hemant";
  const trees =
    ritu === "vasant" ? BLOSSOM : ritu === "sharad" ? AUTUMN : ritu === "grishma" ? GREEN : null;

  return (
    <div className="scene-in absolute inset-0">
      {ritu === "shishir" && (
        <>
          <div className="aurora" />
          <div className="aurora aurora-two" />
          <div className="moon" />
          <div className="stars" />
        </>
      )}
      {ritu === "hemant" && (
        <>
          <div className="moon" />
          <div className="stars" />
          <div className="mist" />
          <div className="mist mist-two" />
        </>
      )}
      {(ritu === "grishma" || ritu === "vasant") && (
        <>
          <div className={`sun ${ritu === "vasant" ? "sun-soft" : ""}`}>
            <div className="sun-rays" />
          </div>
          <Cloud className="cloud-a" fill={ritu === "vasant" ? "#ffe4f0" : "#ffe1bd"} />
          <Cloud className="cloud-b" fill={ritu === "vasant" ? "#e7dcff" : "#ffd0a8"} />
          {ritu === "grishma" && <div className="heat-shimmer" />}
        </>
      )}
      {ritu === "sharad" && (
        <>
          <div className="moon moon-harvest" />
          <div className="stars" />
          <Cloud className="cloud-a" fill="#f3e6ff" />
          <Cloud className="cloud-b" fill="#ffe9d2" />
        </>
      )}
      {ritu === "varsha" && (
        <>
          <Cloud className="cloud-a cloud-storm" fill="#41566d" />
          <Cloud className="cloud-b cloud-storm" fill="#32475f" />
          <Cloud className="cloud-c cloud-storm" fill="#3b5068" />
          <div className="glass-drops" />
          <div className="rain-floor" />
        </>
      )}

      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-x-0 bottom-0 h-[34vh] w-full opacity-60"
      >
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor={front} />
            <stop offset="1" stopColor={far} />
          </linearGradient>
        </defs>
        <path
          d="M0 190L180 70l150 110 190-150 230 170 170-110 190 120 160-100 170 90v130H0z"
          fill={far}
          opacity=".65"
        />
        {cold && (
          <path
            d="M180 70l46 34-28-6-18 16-20-12-24 10zm340-40l58 44-34-8-22 20-24-16-30 14zm590 60l44 30-26-4-18 14-18-12-26 8z"
            fill="#eaf3ff"
            opacity={ritu === "shishir" ? 0.8 : 0.45}
          />
        )}
        <path d="M0 240q180-90 390-20t420-10 360-20 270 20v110H0z" fill={middle} />
        <path d="M0 285q240-55 480-8t500-6 460-12v61H0z" fill={`url(#${id})`} />
        {cold && (
          <>
            <Pine x={90} y={250} s={1.1} />
            <Pine x={170} y={266} s={0.75} />
            <Pine x={1240} y={240} s={1.25} />
            <Pine x={1330} y={262} s={0.85} />
            <Pine x={1145} y={268} s={0.6} />
          </>
        )}
        {trees && (
          <>
            <Tree x={110} y={250} s={1.25} colors={trees} />
            <Tree x={1300} y={245} s={1.4} colors={trees} />
            <Tree x={1180} y={265} s={0.8} colors={trees} />
          </>
        )}
        {ritu === "vasant" &&
          Array.from({ length: 36 }, (_, i) => (
            <circle
              key={i}
              cx={20 + i * 40}
              cy={296 + ((i * 7) % 18)}
              r={3 + (i % 3)}
              fill={["#ffd23f", "#ff8fbb", "#ffffff"][i % 3]}
            />
          ))}
        {ritu === "varsha" && (
          <g fill="#0c1e27">
            <path d="M70 270v-80h50v80zm58 0V150h42v120zm52 0v-64h56v64zm1010 0v-96h46v96zm54 0v-136h52v136zm60 0v-70h44v70z" />
            <path
              d="M86 206h8v8h-8zm58-38h8v8h-8zm0 28h8v8h-8zm60 24h8v8h-8zm1000-28h8v8h-8zm58-36h8v8h-8zm0 34h8v8h-8zm58 30h8v8h-8z"
              fill="#ffd774"
              className="lit"
            />
          </g>
        )}
      </svg>
    </div>
  );
}
