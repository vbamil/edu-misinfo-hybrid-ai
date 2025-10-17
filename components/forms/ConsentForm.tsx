"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ConsentFormValues, consentSchema } from "@/lib/validation/consent";
import { consentVersion } from "@/lib/constants/consent";

export function ConsentForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<ConsentFormValues>({
    resolver: zodResolver(consentSchema)
  });
  const [formError, setFormError] = useState<string | null>(null);

  const onSubmit = async (values: ConsentFormValues) => {
    setFormError(null);
    if (values.consent === "no") {
      router.push("/end");
      return;
    }
    try {
      const response = await fetch("/api/consent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ consentVersion, accepted: values.consent === "yes" })
      });
      if (!response.ok) {
        throw new Error("Unable to record consent");
      }
      const data = await response.json();
      sessionStorage.setItem("participantId", data.participantId);
      router.push("/survey");
    } catch (error) {
      console.error(error);
      setFormError("We were unable to record your consent. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <fieldset className="space-y-3">
        <legend className="text-lg font-semibold text-slate-800">
          Do you consent to participate in this study?
        </legend>
        <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <input type="radio" value="yes" className="h-5 w-5" {...register("consent")} />
          <span className="text-slate-700">I agree to participate</span>
        </label>
        <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <input type="radio" value="no" className="h-5 w-5" {...register("consent")} />
          <span className="text-slate-700">I do not agree</span>
        </label>
        {errors.consent ? (
          <p className="text-sm text-rose-600">{errors.consent.message}</p>
        ) : null}
      </fieldset>
      {formError ? <p className="text-sm text-rose-600">{formError}</p> : null}
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-brand-700 disabled:opacity-60"
      >
        {isSubmitting ? "Submitting..." : "Continue"}
      </button>
    </form>
  );
}
