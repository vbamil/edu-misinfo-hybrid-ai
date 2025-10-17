export default function MethodsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-semibold text-slate-900">Study Methods</h1>
      <p className="text-slate-600">
        HAME collects anonymized survey responses, ingests supporting documents, and applies a hybrid retrieval augmented
        generation pipeline. Evidence is retrieved from curated sources, then a reasoning agent assesses claims using a
        fact-checking prompt. Low-confidence or unclear verdicts are escalated to human reviewers for adjudication.
      </p>
      <p className="text-slate-600">
        Researchers can configure retention policies, export de-identified datasets, and review audit logs for key actions.
      </p>
    </div>
  );
}
