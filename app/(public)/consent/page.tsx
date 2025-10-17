import Link from "next/link";
import { ConsentForm } from "@/components/forms/ConsentForm";
import { consentSections, consentTitle } from "@/lib/constants/consent";

export default function ConsentPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="space-y-8">
        <header className="space-y-4">
          <p className="text-sm uppercase tracking-[0.2em] text-brand-600">Consent</p>
          <h1 className="text-3xl font-semibold text-slate-900">{consentTitle}</h1>
        </header>
        <div className="rounded-3xl bg-white p-8 shadow-xl">
          <div className="space-y-6">
            {consentSections.map((section) => (
              <section key={section.heading} id={section.heading.toLowerCase().replace(/\s+/g, "-")}
                className="space-y-2"
              >
                <h2 className="text-xl font-semibold text-slate-800">{section.heading}</h2>
                <p className="text-slate-600">{section.body}</p>
              </section>
            ))}
          </div>
          <div className="mt-8 border-t border-slate-200 pt-6">
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
              <span>Need a copy?</span>
              <Link href="/api/consent/pdf" className="font-semibold text-brand-600">
                Download consent PDF
              </Link>
            </div>
            <div className="mt-6">
              <ConsentForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
