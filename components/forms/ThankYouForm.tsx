"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";

const schema = z.object({
  wantsResults: z.boolean().default(false),
  email: z
    .string()
    .email("Enter a valid email address")
    .optional()
    .or(z.literal(""))
});

type Values = z.infer<typeof schema>;

export default function ThankYouForm() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting }
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { wantsResults: false, email: "" }
  });
  const [success, setSuccess] = useState<string | null>(null);
  const [failure, setFailure] = useState<string | null>(null);

  const onSubmit = async (values: Values) => {
    setSuccess(null);
    setFailure(null);
    const body = {
      wantsResults: values.wantsResults,
      email: values.wantsResults ? values.email : undefined
    };
    try {
      const res = await fetch("/api/consent/opt-in", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      if (!res.ok) {
        throw new Error("Failed to save preference");
      }
      setSuccess("Preference saved. Thank you!");
    } catch (error) {
      console.error(error);
      setFailure("Unable to save your preference right now. Please try again later.");
    }
  };

  const wantsResults = watch("wantsResults");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <label className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm">
        <input type="checkbox" className="mt-1 h-5 w-5" {...register("wantsResults")} />
        <span className="text-slate-700">
          I would like to receive a summary of the study results when they are available. I understand that providing my email
          is optional.
        </span>
      </label>
      {wantsResults ? (
        <div className="space-y-1">
          <label className="text-sm font-semibold text-slate-700" htmlFor="email">
            Email address
          </label>
          <input
            id="email"
            type="email"
            {...register("email")}
            required={wantsResults}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-800 shadow-sm focus-visible:ring-2 focus-visible:ring-brand-500"
          />
          {errors.email ? <p className="text-sm text-rose-600">{errors.email.message}</p> : null}
        </div>
      ) : null}
      {success ? <p className="text-sm text-emerald-600">{success}</p> : null}
      {failure ? <p className="text-sm text-rose-600">{failure}</p> : null}
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-brand-700 disabled:opacity-60"
      >
        {isSubmitting ? "Saving..." : "Save preference"}
      </button>
    </form>
  );
}
