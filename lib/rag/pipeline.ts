import { prisma } from "@/lib/db/client";
import { runReasoningAgent } from "@/lib/ai/providers";
import { searchSimilar } from "@/lib/rag/retriever";
import { AnalysisStatus, Verdict } from "@prisma/client";

export async function runAnalysisJob(jobId: string) {
  const job = await prisma.analysisJob.findUnique({ include: { claim: true }, where: { id: jobId } });
  if (!job) {
    throw new Error("Analysis job not found");
  }
  const evidence = await searchSimilar(job.claim.text, 5);
  const agentVerdict = await runReasoningAgent(
    job.claim.text,
    evidence.map((item) => ({ text: item.text, source: item.document?.title }))
  );

  const status: AnalysisStatus =
    agentVerdict.confidence < 0.75 || agentVerdict.verdict === "UNCLEAR"
      ? AnalysisStatus.HITL
      : AnalysisStatus.APPROVED;

  await prisma.analysisJob.update({
    where: { id: jobId },
    data: {
      status,
      confidence: agentVerdict.confidence,
      verdict: agentVerdict.verdict as Verdict,
      rationale: agentVerdict.rationale,
      evidenceJson: agentVerdict.evidence
    }
  });

  return { status, agentVerdict };
}
