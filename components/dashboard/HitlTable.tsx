"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Verdict } from "@prisma/client";

type EvidenceItem = { text: string; source?: string };

interface HitlJobRow {
  id: string;
  claim: string;
  verdict: Verdict | null;
  confidence: number;
  rationale: string;
  evidence: EvidenceItem[];
  createdAt: string;
}

export function HitlTable({ jobs }: { jobs: HitlJobRow[] }) {
  const [selected, setSelected] = useState<HitlJobRow | null>(null);
  const [notes, setNotes] = useState("");
  const [verdict, setVerdict] = useState<Verdict>("TRUE");
  const [rationale, setRationale] = useState("");

  const submitReview = async (status: "APPROVED" | "REJECTED") => {
    if (!selected) return;
    const response = await fetch(`/api/analysis/${selected.id}/review`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ verdict, rationale, notes, status })
    });
    if (!response.ok) {
      toast.error("Unable to submit review");
      return;
    }
    toast.success("Review saved");
    setSelected(null);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">Claim</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">Confidence</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">Created</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {jobs.map((job) => (
              <tr
                key={job.id}
                className="cursor-pointer hover:bg-slate-50"
                onClick={() => {
                  setSelected(job);
                  setVerdict(job.verdict ?? "TRUE");
                  setRationale(job.rationale);
                  setNotes("");
                }}
              >
                <td className="px-4 py-3 text-sm text-slate-700">{job.claim}</td>
                <td className="px-4 py-3 text-sm text-slate-700">{job.confidence.toFixed(2)}</td>
                <td className="px-4 py-3 text-sm text-slate-500">{new Date(job.createdAt).toLocaleString()}</td>
              </tr>
            ))}
            {jobs.length === 0 ? (
              <tr>
                <td className="px-4 py-10 text-center text-sm text-slate-500" colSpan={3}>
                  No items pending review.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
      <div className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Review details</h2>
        {selected ? (
          <div className="space-y-3">
            <p className="text-sm text-slate-600">{selected.claim}</p>
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-wide text-slate-500">Evidence</p>
              <ul className="space-y-2 text-xs text-slate-600">
                {selected.evidence.map((item, index) => (
                  <li key={index} className="rounded-xl bg-slate-100 p-3">
                    <p className="font-semibold text-slate-800">{item.source ?? "Document"}</p>
                    <p>{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700" htmlFor="verdict">
                Verdict
              </label>
              <select
                id="verdict"
                value={verdict}
                onChange={(event) => setVerdict(event.target.value as Verdict)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-800"
              >
                {Object.values(Verdict).map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700" htmlFor="rationale">
                Rationale
              </label>
              <textarea
                id="rationale"
                rows={4}
                value={rationale}
                onChange={(event) => setRationale(event.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-800"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700" htmlFor="notes">
                Reviewer notes
              </label>
              <textarea
                id="notes"
                rows={3}
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-800"
              />
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => submitReview("APPROVED")}
                className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm"
              >
                Approve
              </button>
              <button
                type="button"
                onClick={() => submitReview("REJECTED")}
                className="rounded-full bg-rose-600 px-4 py-2 text-sm font-semibold text-white shadow-sm"
              >
                Reject
              </button>
            </div>
          </div>
        ) : (
          <p className="text-sm text-slate-500">Select an item to review.</p>
        )}
      </div>
    </div>
  );
}
