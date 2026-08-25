import { describe, expect, it } from "vitest";
import { storyStage } from "./story";

describe("storyStage", () => {
  it("maps scroll progress to the right narrative beat", () => {
    expect(storyStage(0)).toBe("before");
    expect(storyStage(0.3)).toBe("diagnose");
    expect(storyStage(0.6)).toBe("craft");
    expect(storyStage(0.95)).toBe("after");
  });
});
