"use client";

import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SurveyAnswers, surveyQuestions, surveySchema } from "@/lib/constants/survey";
import { useRouter } from "next/navigation";

const likertScale = [
  { value: "1", label: "Strongly disagree" },
  { value: "2", label: "Disagree" },
  { value: "3", label: "Neutral" },
  { value: "4", label: "Agree" },
  { value: "5", label: "Strongly agree" }
];

export function SurveyForm() {
  const router = useRouter();
  const form = useForm<SurveyAnswers>({
    resolver: zodResolver(surveySchema),
    defaultValues: useMemo(() => {
      const saved = sessionStorage.getItem("surveyDraft");
      if (saved) {
        return JSON.parse(saved);
      }
      return {} as SurveyAnswers;
    }, [])
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch
  } = form;

  useEffect(() => {
    const subscription = watch((values) => {
      sessionStorage.setItem("surveyDraft", JSON.stringify(values));
    });
    return () => subscription.unsubscribe();
  }, [watch]);

  const onSubmit = async (values: SurveyAnswers) => {
    const participantId = sessionStorage.getItem("participantId");
    if (!participantId) {
      router.push("/consent");
      return;
    }
    const response = await fetch("/api/survey/default/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ participantId, answers: values })
    });
    if (response.ok) {
      sessionStorage.removeItem("surveyDraft");
      router.push("/thank-you");
    } else {
      alert("We were unable to submit your survey. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {surveyQuestions.map((question) => (
        <section key={question.id} className="space-y-3 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-800">
            {question.prompt}
            {question.required ? <span className="ml-2 text-rose-500">*</span> : null}
          </h2>
          {question.type === "likert" ? (
            <div className="grid gap-2 sm:grid-cols-5">
              {likertScale.map((option) => (
                <label
                  key={option.value}
                  className="flex flex-col items-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 shadow-sm"
                >
                  <input
                    type="radio"
                    value={option.value}
                    {...register(question.id, {
                      required: question.required ? "This question is required" : false
                    })}
                    className="mb-2 h-4 w-4"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          ) : null}
          {question.type === "multiple" ? (
            <div className="grid gap-2 sm:grid-cols-2">
              {question.options?.map((option) => (
                <label
                  key={option}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 shadow-sm"
                >
                  <input
                    type="radio"
                    value={option}
                    {...register(question.id, {
                      required: question.required ? "This question is required" : false
                    })}
                    className="h-4 w-4"
                  />
                  {option}
                </label>
              ))}
            </div>
          ) : null}
          {question.type === "text" ? (
            <textarea
              {...register(question.id)}
              rows={4}
              maxLength={500}
              placeholder="Optional response (no personally identifying information, please)"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-800 shadow-sm focus-visible:ring-2 focus-visible:ring-brand-500"
            />
          ) : null}
          {errors[question.id] ? (
            <p className="text-sm text-rose-600">{errors[question.id]?.message as string}</p>
          ) : null}
        </section>
      ))}
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-brand-700 disabled:opacity-60"
      >
        {isSubmitting ? "Submitting..." : "Submit survey"}
      </button>
    </form>
  );
}
