import type { Blueprint, PillarId } from "./types";
import { wealthBlueprint } from "./wealth";
import { healthBlueprint } from "./health";
import { relationshipsBlueprint } from "./relationships";

/**
 * Resolve a pillar id ("wealth" | "health" | "relationships") to its
 * authored Blueprint, or null. This is the single lookup the gated
 * delivery pages use — keep it the only gateway between pillar id and
 * content so nothing else reaches into the individual blueprint files.
 */
export const blueprints: Record<PillarId, Blueprint> = {
  wealth: wealthBlueprint,
  health: healthBlueprint,
  relationships: relationshipsBlueprint,
};

export const blueprintList: Blueprint[] = [wealthBlueprint, healthBlueprint, relationshipsBlueprint];

export function getBlueprint(id: string): Blueprint | null {
  // Narrow to a known pillar id before lookup so the caller can rely on the
  // return type without a second cast.
  if (id !== "wealth" && id !== "health" && id !== "relationships") return null;
  return blueprints[id];
}

export type { Blueprint, Module, Lesson, LessonSection, PillarId, BlueprintStatus } from "./types";
