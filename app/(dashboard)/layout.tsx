import { ReactNode } from "react";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";

const navItems = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/surveys", label: "Surveys" },
  { href: "/dashboard/data", label: "Data" },
  { href: "/dashboard/rag", label: "RAG & Analysis" },
  { href: "/dashboard/hitl", label: "HITL Queue" },
  { href: "/dashboard/settings", label: "Governance" },
  { href: "/dashboard/users", label: "Users" }
];

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const session = await getServerSession(authOptions);
  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-xl font-semibold text-slate-900">HAME Research Console</h1>
            <p className="text-sm text-slate-500">Signed in as {session?.user?.email}</p>
          </div>
          <nav className="hidden gap-4 md:flex">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm font-semibold text-slate-600 hover:text-slate-900">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}
