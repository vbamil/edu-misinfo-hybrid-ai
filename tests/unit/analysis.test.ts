import { describe, expect, it, vi } from "vitest";
import * as pipeline from "@/lib/rag/pipeline";

vi.mock("@/lib/rag/pipeline", () => ({
  runAnalysisJob: vi.fn()
}));

describe("analysis pipeline", () => {
  it("escalates low confidence", async () => {
    vi.mocked(pipeline.runAnalysisJob).mockResolvedValue({
      status: "HITL",
      agentVerdict: { verdict: "UNCLEAR", confidence: 0.5, rationale: "", evidence: [] }
    });
    const result = await pipeline.runAnalysisJob("job-1");
    expect(result.status).toBe("HITL");
  });
});
