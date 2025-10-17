export default function EndPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24">
      <div className="rounded-3xl bg-white p-10 text-center shadow-xl">
        <h1 className="text-3xl font-semibold text-slate-900">Thank you for your time</h1>
        <p className="mt-4 text-lg text-slate-600">
          You indicated that you do not wish to participate. No survey responses were recorded.
        </p>
        <p className="mt-6 text-sm text-slate-500">
          You may close this window now. If you have questions about the study, please contact the research team
          at <a href="mailto:research@hame.local">research@hame.local</a>.
        </p>
      </div>
    </div>
  );
}
