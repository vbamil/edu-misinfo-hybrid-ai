import { SurveyForm } from "@/components/forms/SurveyForm";

export default function SurveyPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="space-y-6">
        <header>
          <h1 className="text-3xl font-semibold text-slate-900">Participant Survey</h1>
          <p className="mt-2 text-slate-600">
            Please answer the following questions about your experiences with AI, misinformation, and educational tools. Required
            questions are marked with an asterisk (*).
          </p>
        </header>
        <SurveyForm />
      </div>
    </div>
  );
}
