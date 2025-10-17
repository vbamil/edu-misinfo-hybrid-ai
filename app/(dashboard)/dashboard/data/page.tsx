import { prisma } from "@/lib/db/client";
import { DataTable } from "@/components/dashboard/DataTable";

export default async function DataPage() {
  const responses = await prisma.surveyResponse.findMany({
    include: { participant: true, survey: true },
    orderBy: { submittedAt: "desc" },
    take: 50
  });
  const rows = responses.map((response) => ({
    id: response.id,
    survey: response.survey.title,
    participantCode: response.participant.participantCode,
    submittedAt: response.submittedAt.toISOString(),
    answers: response.answersJson
  }));
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Data Browser</h1>
        <p className="text-sm text-slate-500">Review de-identified survey responses and export datasets.</p>
      </div>
      <DataTable rows={rows} />
    </div>
  );
}
