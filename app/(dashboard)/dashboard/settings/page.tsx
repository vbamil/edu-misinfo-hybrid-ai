import { GovernancePanel } from "@/components/dashboard/GovernancePanel";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Governance</h1>
        <p className="text-sm text-slate-500">
          Configure retention policies, consent templates, and perform administrative actions.
        </p>
      </div>
      <GovernancePanel />
    </div>
  );
}
