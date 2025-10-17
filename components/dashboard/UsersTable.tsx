"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Role } from "@prisma/client";

interface UserRow {
  id: string;
  email: string;
  name: string;
  role: Role;
  createdAt: string;
}

export function UsersTable({ users }: { users: UserRow[] }) {
  const [role, setRole] = useState<Role>(Role.RESEARCHER);
  const [email, setEmail] = useState("");

  const invite = async () => {
    if (!email) return;
    const response = await fetch("/api/users/invite", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, role })
    });
    if (!response.ok) {
      toast.error("Invite failed");
      return;
    }
    toast.success("Invitation sent");
    setEmail("");
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3 rounded-2xl bg-white p-6 shadow-sm">
        <div className="flex-1">
          <label className="text-sm font-semibold text-slate-700" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-800"
          />
        </div>
        <div>
          <label className="text-sm font-semibold text-slate-700" htmlFor="role">
            Role
          </label>
          <select
            id="role"
            value={role}
            onChange={(event) => setRole(event.target.value as Role)}
            className="mt-1 rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-800"
          >
            {Object.values(Role).map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>
        <button
          type="button"
          onClick={invite}
          className="rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-700"
        >
          Invite
        </button>
      </div>
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">Name</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">Email</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">Role</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {users.map((user) => (
              <tr key={user.id}>
                <td className="px-4 py-3 text-sm text-slate-700">{user.name || "—"}</td>
                <td className="px-4 py-3 text-sm text-slate-700">{user.email}</td>
                <td className="px-4 py-3 text-sm text-slate-700">{user.role}</td>
                <td className="px-4 py-3 text-sm text-slate-500">{new Date(user.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
