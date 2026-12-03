import type { Ritu } from "@/lib/season";
import { MaleCharacter } from "./MaleCharacter";
import type { Pose } from "./poses";

/** Stable entry point for the hero and roaming guide character. */
export function AnimeCharacter({ ritu, pose = "idle" }: { ritu: Ritu; pose?: Pose }) {
  return <MaleCharacter ritu={ritu} pose={pose} />;
}
