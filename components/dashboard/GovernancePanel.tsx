"use client";

import { useState } from "react";
import { toast } from "sonner";

export function GovernancePanel() {
  const [purging, setPurging] = useState(false);

  const purge = async () => {
    setPurging(true);
    const response = await fetch("/api/retention/purge", { method: "POST" });
    setPurging(false);
    if (!response.ok) {
      toast.error("Purge failed");
      return;
    }
    const data = await response.json();
    toast.success(`Deleted ${data.deleted} responses`);
  };

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Data retention</h2>
      <p className="mt-2 text-sm text-slate-600">
        Raw responses are automatically purged after the configured retention period. Trigger a manual purge to enforce the
        policy immediately.
      </p>
      <button
        type="button"
        onClick={purge}
        disabled={purging}
        className="mt-4 rounded-full bg-rose-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-rose-700 disabled:opacity-60"
      >
        {purging ? "Purging..." : "Purge now"}
      </button>
    </div>
  );
}
