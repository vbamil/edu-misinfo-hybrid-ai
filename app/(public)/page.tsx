import Link from "next/link";

const features = [
  "Consent-gated participation",
  "Hybrid AI analysis (RAG + reasoning)",
  "Expert reviewer workflow",
  "De-identified exports"
];

export default function LandingPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <div className="rounded-3xl bg-white p-10 shadow-xl">
        <h1 className="text-4xl font-bold text-slate-900">
          Hybrid AI Approaches for Misinformation Detection in Education
        </h1>
        <p className="mt-6 text-lg text-slate-600">
          HAME is a secure research platform designed to study how hybrid human + AI
          systems evaluate educational content for misinformation while safeguarding
          participant privacy.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {features.map((feature) => (
            <div key={feature} className="rounded-2xl border border-slate-200 p-4 shadow-sm">
              <p className="font-semibold text-slate-800">{feature}</p>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <Link
            href="/consent"
            className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-lg font-semibold text-white shadow-md transition hover:bg-brand-700"
          >
            Begin survey
          </Link>
        </div>
      </div>
    </div>
  );
}
