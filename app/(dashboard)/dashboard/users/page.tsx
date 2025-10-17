import { prisma } from "@/lib/db/client";
import { UsersTable } from "@/components/dashboard/UsersTable";

export default async function UsersPage() {
  const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">User management</h1>
        <p className="text-sm text-slate-500">Invite collaborators and manage roles.</p>
      </div>
      <UsersTable users={users.map((user) => ({
        id: user.id,
        email: user.email ?? "",
        name: user.name ?? "",
        role: user.role,
        createdAt: user.createdAt.toISOString()
      }))} />
    </div>
  );
}
