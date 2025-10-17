import Link from "next/link";
import { prisma } from "@/lib/db/client";

export default async function SurveysPage() {
  const surveys = await prisma.survey.findMany({ orderBy: { updatedAt: "desc" } });
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Survey Builder</h1>
          <p className="text-sm text-slate-500">Create and manage participant surveys.</p>
        </div>
        <Link
          href="/dashboard/surveys/new"
          className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-700"
        >
          New survey
        </Link>
      </div>
      <div className="space-y-4">
        {surveys.map((survey) => (
          <div key={survey.id} className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">{survey.title}</h2>
                <p className="text-sm text-slate-500">Status: {survey.status}</p>
              </div>
              <Link
                href={`/dashboard/surveys/${survey.id}`}
                className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                Edit
              </Link>
            </div>
          </div>
        ))}
        {surveys.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-10 text-center text-slate-500">
            No surveys yet. Use the button above to create your first instrument.
          </div>
        ) : null}
      </div>
    </div>
  );
}
