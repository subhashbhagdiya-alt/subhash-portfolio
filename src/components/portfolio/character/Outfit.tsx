import type { Ritu } from "@/lib/season";
import { CLOTHES } from "./clothes";

const INK = "#231a33";

export function Torso({ ritu }: { ritu: Ritu }) {
  const { coat, trim } = CLOTHES[ritu];
  const line = { stroke: INK, strokeWidth: 2.6, strokeLinejoin: "round" as const };
  return (
    <g>
      <path d="M99 180q21-9 42 0l15 66q-36 15-72 0z" fill={coat} {...line} />
      <path d="M137 184q9 32 15 60-9 6-19 7 8-34 4-67z" fill="#1b1030" opacity=".17" />
      {ritu === "vasant" && (
        <g>
          <path d="M106 178q14 22 28 0" fill="#fff3bd" {...line} />
          <path d="M92 223q28 11 56 0l3 12q-31 12-62 0z" fill={trim} {...line} />
          <path d="M120 196v22" stroke={trim} strokeWidth="3" />
          {[202, 212].map((y) => (
            <circle key={y} cx="125" cy={y} r="2.6" fill="#fff" />
          ))}
        </g>
      )}
      {ritu === "grishma" && (
        <g>
          <path d="M101 180l19 28 19-28q9 3 11 10l-30 30-30-30q2-7 11-10z" fill={trim} {...line} />
          <path d="M108 178l12 17 12-17" fill="#ffdcc2" {...line} />
          <circle cx="120" cy="222" r="6" fill="#ffc63a" {...line} />
        </g>
      )}
      {ritu === "varsha" && (
        <g>
          <path d="M104 178l16 19 16-19" fill="#ffe389" {...line} />
          <path d="M120 197v52" stroke={trim} strokeWidth="2.6" />
          {[208, 223, 238].map((y) => (
            <circle key={y} cx="128" cy={y} r="3.6" fill="#7a5a10" />
          ))}
          <path d="M95 227h17m16 0h17" stroke={trim} strokeWidth="3.4" strokeLinecap="round" />
        </g>
      )}
      {ritu === "sharad" && (
        <g>
          <path d="M104 178l22 40 14-40q-18-8-36 0z" fill="#fbe9cd" {...line} />
          <path d="M101 180l31 49M140 181l-15 34" stroke={INK} strokeWidth="8" />
          <path d="M101 180l31 49M140 181l-15 34" stroke="#7c2f1d" strokeWidth="4" />
          <path d="M93 229q27 10 54 0l3 9q-30 11-60 0z" fill="#7c2f1d" {...line} />
          <path
            d="M104 206l5 6 8-1-4 7 4 6-8-1-3 7-3-7-7 0 4-6-3-7 6 3z"
            fill={trim}
            opacity=".9"
          />
        </g>
      )}
      {ritu === "hemant" && (
        <g>
          <path d="M109 180l11 40 11-40 6 68q-17 4-34 0z" fill={trim} {...line} />
          <path d="M96 230h13m22 0h13" stroke="#175047" strokeWidth="4" strokeLinecap="round" />
          {[210, 224, 238].map((y) => (
            <circle key={y} cx="107" cy={y} r="2.8" fill="#f0b02e" />
          ))}
        </g>
      )}
      {ritu === "shishir" && (
        <g>
          <path d="M120 192v58" stroke="#1d3463" strokeWidth="2.6" />
          {[204, 220, 236].map((y) => (
            <circle key={y} cx="111" cy={y} r="3.8" fill={trim} {...line} />
          ))}
          <path d="M86 243q34 13 68 0l2 8q-36 15-72 0z" fill={trim} {...line} />
        </g>
      )}
    </g>
  );
}

/** Neck wrap drawn over the arms, with a tail that flutters behind. */
export function ScarfTail({ ritu }: { ritu: Ritu }) {
  return (
    <path
      className="a-scarf"
      d="M104 184C76 190 58 214 30 208c10 8 12 14 6 22 24 4 42-14 72-30z"
      fill={CLOTHES[ritu].scarf}
      stroke={INK}
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
  );
}

export function ScarfWrap({ ritu }: { ritu: Ritu }) {
  const big = ritu === "hemant" || ritu === "shishir";
  return (
    <path
      d={big ? "M93 172q27 19 54 0l5 15q-32 24-64 0z" : "M102 175q18 11 36 0l3 8q-21 15-42 0z"}
      fill={CLOTHES[ritu].scarf}
      stroke={INK}
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
  );
}

export function Headwear({ ritu }: { ritu: Ritu }) {
  const line = { stroke: INK, strokeWidth: 2.6, strokeLinejoin: "round" as const };
  if (ritu === "vasant")
    return (
      <g stroke={INK} strokeWidth="1.5">
        <path d="M62 66q58-44 116 0" stroke="#4f9a4a" strokeWidth="5" fill="none" />
        {[
          [64, 65, "#ff8fbb"],
          [88, 50, "#ffd23f"],
          [120, 44, "#ffffff"],
          [152, 50, "#b99bff"],
          [176, 65, "#ff8fbb"],
        ].map(([cx, cy, fill]) => (
          <g key={`${cx}`} transform={`translate(${cx} ${cy})`} fill={`${fill}`}>
            {[0, 72, 144, 216, 288].map((turn) => (
              <ellipse key={turn} cy="-7" rx="5.5" ry="7" transform={`rotate(${turn})`} />
            ))}
            <circle r="4" fill="#ffb42e" />
          </g>
        ))}
      </g>
    );
  if (ritu === "grishma")
    return (
      <g transform="rotate(-7 120 56)">
        <path d="M76 60C76-2 164-2 164 60z" fill="#f6ca69" {...line} />
        <path d="M78 44q42 12 84 0l2 13q-44 12-88 0z" fill="#e8584c" />
        <ellipse cx="120" cy="61" rx="90" ry="11" fill="#f6ca69" {...line} />
        <path d="M42 61q78 12 156 0" stroke="#c9953a" strokeWidth="2" fill="none" />
      </g>
    );
  if (ritu === "varsha")
    return (
      <g transform="translate(168 84)" {...line}>
        <path d="M0-13q18 21 0 24t0-24z" fill="#4cc6f0" />
        <circle cx="-3" cy="3" r="3" fill="#fff" stroke="none" />
      </g>
    );
  if (ritu === "sharad")
    return (
      <path
        transform="translate(170 76) rotate(18)"
        d="M0-18l6 9 12-3-5 11 9 7-13 3 1 11-10-7-10 7 1-11-13-3 9-7-5-11 12 3z"
        fill="#ff9a35"
        {...line}
      />
    );
  if (ritu === "hemant")
    return (
      <g {...line}>
        <path d="M52 108C44 6 196 6 188 108" stroke={INK} strokeWidth="11" fill="none" />
        <path d="M52 108C44 6 196 6 188 108" stroke="#f0b02e" strokeWidth="5.5" fill="none" />
        <ellipse cx="54" cy="122" rx="15" ry="21" fill="#ffc84f" />
        <ellipse cx="186" cy="122" rx="15" ry="21" fill="#ffc84f" />
      </g>
    );
  return (
    <g {...line}>
      <circle className="a-ahoge" cx="120" cy="6" r="15" fill="#f1f6ff" />
      <path d="M54 74C42-2 198-2 186 74q-66-25-132 0z" fill="#e4435a" />
      <path d="M52 62q68-27 136 0l1 18q-69-25-138 0z" fill="#f77c8b" />
      <path d="M72 58v14m24-20v14m24-17v15m24-12v14m24-8v13" stroke="#bd2f45" strokeWidth="3.5" />
    </g>
  );
}
