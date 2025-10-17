"use client";

import { SurveyStatus } from "@prisma/client";
import { useState } from "react";
import { toast } from "sonner";

interface SurveyJsonEditorProps {
  survey: {
    id: string;
    schemaJson: unknown;
    status: SurveyStatus;
  };
}

export function JSONEditor({ survey }: SurveyJsonEditorProps) {
  const [content, setContent] = useState(JSON.stringify(survey.schemaJson, null, 2));
  const [status, setStatus] = useState<SurveyStatus>(survey.status);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    const response = await fetch(`/api/surveys/${survey.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ schemaJson: JSON.parse(content), status })
    });
    setSaving(false);
    if (!response.ok) {
      toast.error("Unable to save survey");
      return;
    }
    toast.success("Survey updated");
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700" htmlFor="status">
          Status
        </label>
        <select
          id="status"
          value={status}
          onChange={(event) => setStatus(event.target.value as SurveyStatus)}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-800 shadow-sm"
        >
          {Object.values(SurveyStatus).map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </div>
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700" htmlFor="schema">
          Survey schema JSON
        </label>
        <textarea
          id="schema"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          rows={16}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-sm text-slate-800 shadow-inner"
        />
      </div>
      <button
        type="button"
        onClick={handleSave}
        disabled={saving}
        className="rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-md hover:bg-brand-700 disabled:opacity-60"
      >
        {saving ? "Saving..." : "Save changes"}
      </button>
    </div>
  );
}
