import { useId } from "react";
import type { Ritu } from "@/lib/season";
import { PowerHero } from "./PowerHero";
import type { Pose } from "./poses";

type Props = {
  ritu: Ritu;
  pose?: Pose;
  /**
   * "brush" keeps the hero in full colour and paints an ink-wash circle and a red sun behind it.
   * "light" is just the hero, for the small roaming guide.
   */
  ink?: "brush" | "light";
};

/** The page's hero for the hero stage, the roaming guide and the welcome screen. */
export function AnimeCharacter({ ritu, pose = "idle", ink = "brush" }: Props) {
  const id = `ink-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;
  if (ink === "light") return <PowerHero ritu={ritu} pose={pose} />;

  return (
    <span className="relative block size-full">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[10%] top-[2%] bottom-[8%] flex items-center justify-center"
      >
        {/* The ink circle (ensō) turns very slowly; its rough edge is drawn once, then turned. */}
        <svg
          viewBox="0 0 100 100"
          className="aspect-square h-full text-foreground opacity-70 animate-spin [animation-duration:70s] motion-reduce:animate-none"
          fill="none"
        >
          <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="2" seed="6" />
            <feDisplacementMap in="SourceGraphic" scale="3.2" />
          </filter>
          <g filter={`url(#${id})`} stroke="currentColor" strokeLinecap="round">
            <path d="M50 6A44 44 0 1 1 18 20" strokeWidth="5" />
            <path d="M50 10A40 40 0 1 1 22 23" strokeWidth="1.6" opacity=".6" />
            <circle cx="83" cy="17" r="1.8" fill="currentColor" strokeWidth="0" />
            <circle cx="90" cy="26" r="1.1" fill="currentColor" strokeWidth="0" />
            <circle cx="12" cy="78" r="1.4" fill="currentColor" strokeWidth="0" />
          </g>
        </svg>
      </span>
      {/* A red sun, the way ink paintings are signed. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-[4%] top-[6%] size-[15%] rounded-full bg-[#c1272d] opacity-85 blur-[0.5px]"
      />
      <PowerHero ritu={ritu} pose={pose} />
    </span>
  );
}
