"use client";

import { useState } from "react";
import { toast } from "sonner";

interface ClaimsPanelProps {
  documents: Array<{ id: string; title: string; status: string; createdAt: string }>;
  claims: Array<{ id: string; text: string; createdAt: string }>;
}

export function ClaimsPanel({ documents, claims }: ClaimsPanelProps) {
  const [claimText, setClaimText] = useState("");
  const [context, setContext] = useState("");
  const [running, setRunning] = useState(false);

  const submitClaim = async () => {
    if (!claimText.trim()) {
      toast.error("Enter a claim to analyze");
      return;
    }
    setRunning(true);
    const claimResponse = await fetch("/api/claims", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: claimText, context })
    });
    if (!claimResponse.ok) {
      toast.error("Unable to create claim");
      setRunning(false);
      return;
    }
    const { claim } = await claimResponse.json();
    const analysisResponse = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ claimId: claim.id })
    });
    setRunning(false);
    if (!analysisResponse.ok) {
      toast.error("Analysis failed");
      return;
    }
    toast.success("Analysis queued");
    setClaimText("");
    setContext("");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Submit a claim</h2>
        <textarea
          value={claimText}
          onChange={(event) => setClaimText(event.target.value)}
          rows={4}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-800 shadow-sm"
          placeholder="Enter a factual claim to analyze"
        />
        <textarea
          value={context}
          onChange={(event) => setContext(event.target.value)}
          rows={3}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-800 shadow-sm"
          placeholder="Optional context"
        />
        <button
          type="button"
          disabled={running}
          onClick={submitClaim}
          className="rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-md hover:bg-brand-700 disabled:opacity-60"
        >
          {running ? "Submitting..." : "Run analysis"}
        </button>
      </section>
      <section className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Recent documents</h2>
        <ul className="space-y-3 text-sm text-slate-600">
          {documents.map((document) => (
            <li key={document.id} className="rounded-xl border border-slate-200 p-3">
              <p className="font-semibold text-slate-800">{document.title}</p>
              <p>Status: {document.status}</p>
            </li>
          ))}
          {documents.length === 0 ? <li>No documents uploaded yet.</li> : null}
        </ul>
        <h3 className="text-lg font-semibold text-slate-900">Recent claims</h3>
        <ul className="space-y-3 text-sm text-slate-600">
          {claims.map((claim) => (
            <li key={claim.id} className="rounded-xl border border-slate-200 p-3">
              <p className="font-semibold text-slate-800">{claim.text}</p>
              <p>Created {new Date(claim.createdAt).toLocaleString()}</p>
            </li>
          ))}
          {claims.length === 0 ? <li>No claims submitted yet.</li> : null}
        </ul>
      </section>
    </div>
  );
}
