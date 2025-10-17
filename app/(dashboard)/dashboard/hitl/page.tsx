import { prisma } from "@/lib/db/client";
import { HitlTable } from "@/components/dashboard/HitlTable";

export default async function HitlPage() {
  const jobs = await prisma.analysisJob.findMany({
    where: { status: { in: ["HITL"] } },
    include: { claim: true },
    orderBy: { createdAt: "desc" }
  });
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Human-in-the-loop queue</h1>
        <p className="text-sm text-slate-500">Review uncertain verdicts, approve or reject, and add notes.</p>
      </div>
      <HitlTable jobs={jobs.map((job) => ({
        id: job.id,
        claim: job.claim.text,
        verdict: job.verdict,
        confidence: job.confidence ?? 0,
        rationale: job.rationale ?? "",
        evidence: job.evidenceJson ?? [],
        createdAt: job.createdAt.toISOString()
      }))} />
    </div>
  );
}
