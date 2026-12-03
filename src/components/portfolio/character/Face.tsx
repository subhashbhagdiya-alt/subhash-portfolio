import type { Face as Mood } from "./poses";

const INK = "#231a33";
const LID = "#1a1230";

/** One large anime eye with two highlights and a heavy upper lash. */
function Eye({ x, iris, wide }: { x: number; iris: string; wide: boolean }) {
  const out = x < 120 ? -1 : 1;
  return (
    <g className="a-eye">
      <path
        d={`M${x - 16} 118C${x - 14} 98 ${x + 14} 98 ${x + 16} 118C${x + 17} 140 ${x + 10} 149 ${x} 149S${x - 17} 140 ${x - 16} 118Z`}
        fill="#fff"
      />
      <g className="a-iris">
        <ellipse cx={x} cy="125" rx={wide ? 8 : 13} ry={wide ? 11 : 20} fill={`url(#${iris})`} />
        <ellipse cx={x} cy="123" rx={wide ? 3.5 : 6} ry={wide ? 5 : 10} fill="#0d1030" />
        <ellipse
          cx={x + 5}
          cy="114"
          rx="5.5"
          ry="6.5"
          fill="#fff"
          transform={`rotate(20 ${x + 5} 114)`}
        />
        <circle cx={x - 6} cy="135" r="2.8" fill="#fff" />
        {!wide && (
          <path d={`M${x + 6} 131l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z`} fill="#e6fdff" />
        )}
      </g>
      <path
        d={`M${x - 19} 117C${x - 14} 96 ${x + 13} 96 ${x + 19} 115L${x + 14} 112C${x + 6} 104 ${x - 8} 104 ${x - 15} 117Z`}
        fill={LID}
        stroke={LID}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d={`M${x + out * 16} 111l${out * 8} -6M${x + out * 18} 117l${out * 8} -1`}
        stroke={LID}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d={`M${x - 8} 150q8 3 16 0`}
        stroke={INK}
        strokeOpacity=".55"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>
  );
}

function Closed({ x, up }: { x: number; up: boolean }) {
  return (
    <path
      d={up ? `M${x - 16} 130q16-25 32 0` : `M${x - 16} 122q16 18 32 0`}
      stroke={LID}
      strokeWidth="5.5"
      strokeLinecap="round"
    />
  );
}

function Mouth({ mood }: { mood: Mood }) {
  if (mood === "happy")
    return (
      <g>
        <path
          d="M105 153q15 4 30 0-2 21-15 21t-15-21z"
          fill="#8c2a47"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M111 169q9-9 18 0-9 8-18 0z" fill="#ff8d9c" />
        <path d="M109 155q11 3 22 0v3q-11 3-22 0z" fill="#fff" />
      </g>
    );
  if (mood === "wink")
    return (
      <g>
        <path
          d="M106 156q7 9 14 1 7 8 14-1"
          stroke="#8c2a47"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path d="M123 160q8-1 8 5t-6 6q-5-2-2-11z" fill="#ff8d9c" stroke={INK} strokeWidth="1.5" />
      </g>
    );
  if (mood === "surprised")
    return (
      <ellipse cx="120" cy="162" rx="7" ry="9" fill="#8c2a47" stroke={INK} strokeWidth="2.2" />
    );
  if (mood === "asleep")
    return (
      <g>
        <path d="M113 160q7 5 14 0" stroke="#8c2a47" strokeWidth="2.6" strokeLinecap="round" />
        <circle className="a-snore" cx="136" cy="152" r="9" fill="#cdeeff" fillOpacity=".75" />
      </g>
    );
  if (mood === "focus")
    return (
      <path
        d="M110 158q10 8 22-3"
        stroke="#8c2a47"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    );
  return <path d="M110 156q10 10 20 0" stroke="#8c2a47" strokeWidth="3" strokeLinecap="round" />;
}

const BROWS: Record<Mood, [string, string]> = {
  open: ["M80 94q12-8 26-3", "M134 91q14-5 26 3"],
  happy: ["M80 90q12-9 26-4", "M134 86q14-5 26 4"],
  wink: ["M80 92q12-8 26-3", "M134 93q14-3 26 4"],
  surprised: ["M80 84q12-10 26-4", "M134 80q14-6 26 4"],
  asleep: ["M82 100q12-4 24 0", "M134 100q12-4 24 0"],
  focus: ["M80 89q14 0 27 10", "M133 99q13-10 27-10"],
};

export function Face({ mood, iris }: { mood: Mood; iris: string }) {
  return (
    <g>
      <g fill="#ff6f8d">
        <ellipse cx="80" cy="148" rx="12" ry="6.5" opacity=".38" />
        <ellipse cx="160" cy="148" rx="12" ry="6.5" opacity=".38" />
        <path
          d="M73 151l4-7M79 152l4-7M85 151l4-7M151 151l4-7M157 152l4-7M163 151l4-7"
          stroke="#e8506f"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity=".7"
        />
      </g>
      <g stroke="#34274f" strokeWidth="3.4" strokeLinecap="round">
        <path d={BROWS[mood][0]} />
        <path d={BROWS[mood][1]} />
      </g>
      {(mood === "open" || mood === "focus" || mood === "surprised") && (
        <>
          <Eye x={93} iris={iris} wide={mood === "surprised"} />
          <Eye x={147} iris={iris} wide={mood === "surprised"} />
        </>
      )}
      {mood === "wink" && (
        <>
          <Eye x={93} iris={iris} wide={false} />
          <Closed x={147} up />
        </>
      )}
      {(mood === "happy" || mood === "asleep") && (
        <>
          <Closed x={93} up={mood === "happy"} />
          <Closed x={147} up={mood === "happy"} />
        </>
      )}
      <path d="M121 143l-2 4h3" stroke="#d98d74" strokeWidth="2" strokeLinecap="round" />
      <Mouth mood={mood} />
    </g>
  );
}
