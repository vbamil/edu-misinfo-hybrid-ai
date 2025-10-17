"use client";

import { useState } from "react";
import { SurveyStatus } from "@prisma/client";
import { toast } from "sonner";

export function CreateSurveyForm() {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [status, setStatus] = useState<SurveyStatus>(SurveyStatus.DRAFT);
  const [schemaJson, setSchemaJson] = useState("{\n  \"questions\": []\n}");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async () => {
    setSaving(true);
    const response = await fetch("/api/surveys", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, slug, status, schemaJson: JSON.parse(schemaJson) })
    });
    setSaving(false);
    if (!response.ok) {
      toast.error("Unable to create survey");
      return;
    }
    toast.success("Survey created");
    setTitle("");
    setSlug("");
    setSchemaJson("{\n  \"questions\": []\n}");
  };

  return (
    <div className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-semibold text-slate-700" htmlFor="title">
            Title
          </label>
          <input
            id="title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-800"
          />
        </div>
        <div>
          <label className="text-sm font-semibold text-slate-700" htmlFor="slug">
            Slug
          </label>
          <input
            id="slug"
            value={slug}
            onChange={(event) => setSlug(event.target.value)}
            placeholder="identifier"
            className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-800"
          />
        </div>
      </div>
      <div>
        <label className="text-sm font-semibold text-slate-700" htmlFor="status">
          Status
        </label>
        <select
          id="status"
          value={status}
          onChange={(event) => setStatus(event.target.value as SurveyStatus)}
          className="mt-1 rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-800"
        >
          {Object.values(SurveyStatus).map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="text-sm font-semibold text-slate-700" htmlFor="schemaJson">
          Schema JSON
        </label>
        <textarea
          id="schemaJson"
          value={schemaJson}
          onChange={(event) => setSchemaJson(event.target.value)}
          rows={12}
          className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-sm text-slate-800"
        />
      </div>
      <button
        type="button"
        disabled={saving}
        onClick={handleSubmit}
        className="rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-700 disabled:opacity-60"
      >
        {saving ? "Saving..." : "Create"}
      </button>
    </div>
  );
}
