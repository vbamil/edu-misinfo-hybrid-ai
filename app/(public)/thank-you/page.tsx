import ThankYouForm from "@/components/forms/ThankYouForm";

export default function ThankYouPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <div className="space-y-6 rounded-3xl bg-white p-10 shadow-xl">
        <h1 className="text-3xl font-semibold text-slate-900">Thank you for participating!</h1>
        <p className="text-lg text-slate-600">
          Your responses help us understand how hybrid human and AI systems can improve misinformation detection in
          educational content. If you would like to receive a summary of the results, you may opt in below.
        </p>
        <ThankYouForm />
      </div>
    </div>
  );
}
