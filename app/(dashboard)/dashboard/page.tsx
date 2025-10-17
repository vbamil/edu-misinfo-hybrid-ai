import { prisma } from "@/lib/db/client";
import { StatsCards } from "@/components/dashboard/StatsCards";

async function getStats() {
  const [participants, responses, pendingHitl, approved, flagged] = await Promise.all([
    prisma.participant.count(),
    prisma.surveyResponse.count(),
    prisma.analysisJob.count({ where: { status: "HITL" } }),
    prisma.analysisJob.count({ where: { status: "APPROVED" } }),
    prisma.analysisJob.count({ where: { status: "REJECTED" } })
  ]);

  return {
    participants,
    responses,
    pendingHitl,
    approved,
    flagged
  };
}

export default async function DashboardPage() {
  const stats = await getStats();
  return (
    <div className="space-y-8">
      <StatsCards
        stats={[
          { title: "Consented participants", value: stats.participants },
          { title: "Completed surveys", value: stats.responses },
          { title: "Queued for review", value: stats.pendingHitl },
          { title: "Approved verdicts", value: stats.approved },
          { title: "Flagged verdicts", value: stats.flagged }
        ]}
      />
      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-800">Submission cadence</h2>
        <p className="mt-2 text-sm text-slate-500">
          Charts and advanced analytics can be configured by connecting the TanStack table data to visualization libraries.
        </p>
      </section>
    </div>
  );
}
