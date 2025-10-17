import { CreateSurveyForm } from "@/components/forms/CreateSurveyForm";

export default function NewSurveyPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Create survey</h1>
        <p className="text-sm text-slate-500">Define a new survey schema and publication status.</p>
      </div>
      <CreateSurveyForm />
    </div>
  );
}
