export type StoryStage = "before" | "diagnose" | "craft" | "after";

export function storyStage(progress: number): StoryStage {
  if (progress < 0.25) return "before";
  if (progress < 0.5) return "diagnose";
  if (progress < 0.8) return "craft";
  return "after";
}
