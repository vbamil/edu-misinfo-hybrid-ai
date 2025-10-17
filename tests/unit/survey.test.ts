import { describe, expect, it } from "vitest";
import { surveySchema } from "@/lib/constants/survey";

describe("survey schema", () => {
  it("validates required fields", () => {
    const result = surveySchema.safeParse({
      trust_ai: "5",
      verify_sources: "4",
      misinfo_frequency: "Daily",
      ai_detection_confidence: "3",
      human_review_value: "5"
    });
    expect(result.success).toBe(true);
  });
});
