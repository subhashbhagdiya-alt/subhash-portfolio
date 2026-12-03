import type { Ritu } from "@/lib/season";
import type { Pose } from "./poses";
import { SpiderManCharacter } from "./SpiderManCharacter";

/** Stable entry point for the hero and roaming guide character. */
export function AnimeCharacter({ ritu, pose = "idle" }: { ritu: Ritu; pose?: Pose }) {
  return <SpiderManCharacter ritu={ritu} pose={pose} />;
}
