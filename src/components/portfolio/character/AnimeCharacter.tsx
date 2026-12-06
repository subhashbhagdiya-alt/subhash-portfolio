import { useId } from "react";
import type { Ritu } from "@/lib/season";
import { PowerHero } from "./PowerHero";
import type { Pose } from "./poses";

type Props = {
  ritu: Ritu;
  pose?: Pose;
  /**
   * "brush" paints the full ink wash: rough brush edges, paper grain and a red seal.
   * "light" is the cheap version for the small roaming guide: plain ink tones only.
   */
  ink?: "brush" | "light";
};

/** The page's hero for the hero stage, the roaming guide and the welcome screen, in ink wash. */
export function AnimeCharacter({ ritu, pose = "idle", ink = "brush" }: Props) {
  const id = `ink-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;

  if (ink === "light") {
    return (
      <span className="block size-full [filter:grayscale(1)_sepia(0.25)_contrast(1.45)_brightness(1.04)]">
        <PowerHero ritu={ritu} pose={pose} />
      </span>
    );
  }

  return (
    <span className="relative block size-full">
      <svg
        aria-hidden="true"
        focusable="false"
        width="0"
        height="0"
        className="pointer-events-none absolute"
      >
        <filter id={id} x="-6%" y="-6%" width="112%" height="112%" colorInterpolationFilters="sRGB">
          {/* Everything becomes grey first, then is pushed into ink and paper tones. */}
          <feColorMatrix
            type="matrix"
            values="0.33 0.5 0.17 0 0  0.33 0.5 0.17 0 0  0.33 0.5 0.17 0 0  0 0 0 1 0"
            result="grey"
          />
          <feComponentTransfer in="grey" result="wash">
            <feFuncR type="table" tableValues="0.05 0.2 0.56 0.95" />
            <feFuncG type="table" tableValues="0.05 0.19 0.54 0.92" />
            <feFuncB type="table" tableValues="0.07 0.2 0.5 0.86" />
          </feComponentTransfer>
          {/* A slow wobble gives the outlines the feel of a brush. */}
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.03"
            numOctaves="2"
            seed="4"
            result="warp"
          />
          <feDisplacementMap
            in="wash"
            in2="warp"
            scale="4"
            xChannelSelector="R"
            yChannelSelector="G"
            result="brush"
          />
          {/* Fine grain, like ink soaking into rice paper. */}
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            seed="9"
            result="grain"
          />
          <feColorMatrix
            in="grain"
            type="matrix"
            values="0.2 0 0 0 0.78  0.2 0 0 0 0.78  0.2 0 0 0 0.78  0 0 0 0 1"
            result="paper"
          />
          <feBlend in="brush" in2="paper" mode="multiply" result="textured" />
          <feComposite in="textured" in2="brush" operator="in" />
        </filter>
      </svg>
      <span className="block size-full" style={{ filter: `url(#${id})` }}>
        <PowerHero ritu={ritu} pose={pose} />
      </span>
      {/* A red signature seal, as on a real ink painting. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[3%] right-[2%] grid size-[13%] -rotate-6 place-items-center rounded-[3px] bg-[#c1272d] shadow-sm"
      >
        <svg viewBox="0 0 24 24" className="size-[70%]" fill="none">
          <path
            d="M5 7h14M12 4v16M6 13c3 1 5 3 6 7M18 13c-3 1-5 3-6 7"
            stroke="#f6e9d8"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </span>
    </span>
  );
}
