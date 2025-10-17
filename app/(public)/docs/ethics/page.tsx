export default function EthicsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-semibold text-slate-900">Ethics & Compliance</h1>
      <p className="text-slate-600">
        The platform enforces consent gating, data minimization, and configurable retention to align with IRB guidelines.
        Personally identifying information is excluded by design, and participants may withdraw at any time by contacting the
        research team. Administrators can remove participant codes to erase associated records.
      </p>
      <p className="text-slate-600">
        Audit logs capture administrative actions without storing sensitive data, supporting accountability for governance
        decisions.
      </p>
    </div>
  );
}
