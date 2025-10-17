import { notFound } from "next/navigation";
import { prisma } from "@/lib/db/client";
import { JSONEditor } from "@/components/forms/SurveyJsonEditor";

export default async function SurveyDetailPage({ params }: { params: { id: string } }) {
  const survey = await prisma.survey.findUnique({ where: { id: params.id } });
  if (!survey) {
    notFound();
  }
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">{survey.title}</h1>
        <p className="text-sm text-slate-500">Update survey schema and publication status.</p>
      </div>
      <JSONEditor survey={survey} />
    </div>
  );
}
