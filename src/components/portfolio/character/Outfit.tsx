import type { Ritu } from "@/lib/season";
import { CLOTHES } from "./clothes";

const INK = "#231a33";

/** Sailor-style blouse, ribbon and pleated skirt, coloured by ritu. */
export function Torso({ ritu }: { ritu: Ritu }) {
  const { coat, trim, trousers } = CLOTHES[ritu];
  const line = { stroke: INK, strokeWidth: 2.6, strokeLinejoin: "round" as const };
  const bow = ritu === "hemant" ? "#f0b02e" : ritu === "shishir" ? "#e4435a" : "#ff5d7a";
  return (
    <g>
      <g className="a-skirt">
        <path d="M91 214q29 9 58 0l17 44q-46 14-92 0z" fill={trousers} {...line} />
        <path
          d="M104 222l-8 36M114 224l-4 36M126 224l4 36M136 222l8 36"
          stroke={INK}
          strokeOpacity=".28"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M89 252q31 10 62 0l1 6q-32 12-64 0z" fill={trim} opacity=".9" />
      </g>
      <path d="M99 180q21-9 42 0l11 41q-32 11-64 0z" fill={coat} {...line} />
      <path d="M137 184q6 18 10 36-5 3-10 4 5-20 0-40z" fill="#1b1030" opacity=".15" />
      <path d="M101 177q19 14 38 0l9 8-28 22-28-22z" fill={trim} {...line} />
      <path d="M108 190q12 9 24 0" stroke={INK} strokeOpacity=".3" strokeWidth="2" fill="none" />
      <g {...line}>
        <path d="M120 205l-17-8q-5 11 4 17z" fill={bow} />
        <path d="M120 205l17-8q5 11-4 17z" fill={bow} />
        <path d="M120 205l-6 20h5zM120 205l6 20h-5z" fill={bow} />
        <circle cx="120" cy="205" r="4.2" fill={bow} />
      </g>
      {ritu === "vasant" && <circle cx="106" cy="222" r="3" fill="#fff" opacity=".9" />}
      {ritu === "sharad" && (
        <path d="M133 216l3 4 5-1-2 5 3 4-5-1-3 4-1-5-5-2 4-3z" fill="#ffd27a" />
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
