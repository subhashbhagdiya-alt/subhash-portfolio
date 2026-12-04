import type { Ritu } from "@/lib/season";
import { PowerHero } from "./PowerHero";
import type { Pose } from "./poses";

/** The page's hero for the hero stage, the roaming guide and the welcome screen. */
export function AnimeCharacter({ ritu, pose = "idle" }: { ritu: Ritu; pose?: Pose }) {
  return <PowerHero ritu={ritu} pose={pose} />;
}
