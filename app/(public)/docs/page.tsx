import Link from "next/link";

const links = [
  { href: "/docs/methods", label: "Methods" },
  { href: "/docs/ethics", label: "Ethics" },
  { href: "/docs/data", label: "Data Handling" }
];

export default function DocsIndexPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-semibold text-slate-900">About the HAME Study</h1>
      <p className="text-slate-600">
        The Hybrid AI Approaches for Misinformation Detection in Education project investigates how AI-assisted tools and
        human reviewers can collaborate to assess educational claims.
      </p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="block rounded-2xl border border-slate-200 bg-slate-50 p-4 font-semibold text-slate-800 shadow-sm hover:bg-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
