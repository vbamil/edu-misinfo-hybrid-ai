export default function DataHandlingPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-semibold text-slate-900">Data Handling</h1>
      <p className="text-slate-600">
        Survey responses are stored without IP addresses or user-agent metadata and linked only to pseudonymous participant
        codes. Optional emails for results are isolated in a dedicated table. Scheduled retention jobs remove raw responses
        after the configured window while preserving aggregated metrics.
      </p>
      <p className="text-slate-600">
        Export tools provide CSV and JSON datasets stripped of direct identifiers, and PDF summaries for committee review.
      </p>
    </div>
  );
}
