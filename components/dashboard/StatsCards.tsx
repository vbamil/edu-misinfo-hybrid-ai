interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
}

export function StatsCards({ stats }: { stats: StatCardProps[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.title} className="rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">{stat.title}</p>
          <p className="mt-2 text-3xl font-semibold text-slate-900">{stat.value}</p>
          {stat.subtitle ? <p className="mt-1 text-sm text-slate-500">{stat.subtitle}</p> : null}
        </div>
      ))}
    </div>
  );
}
