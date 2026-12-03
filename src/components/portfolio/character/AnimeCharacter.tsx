import type { Ritu } from "@/lib/season";
import { MarvelCharacter } from "./MarvelCharacter";
import type { Pose } from "./poses";

/** Shared page-random Marvel hero for the hero stage and roaming guide. */
export function AnimeCharacter({ ritu, pose = "idle" }: { ritu: Ritu; pose?: Pose }) {
  return <MarvelCharacter ritu={ritu} pose={pose} />;
}
