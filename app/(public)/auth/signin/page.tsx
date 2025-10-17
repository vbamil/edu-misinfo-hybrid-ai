import { SignInForm } from "@/components/forms/SignInForm";

export default function SignInPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="space-y-6 rounded-3xl bg-white p-10 shadow-xl">
        <h1 className="text-2xl font-semibold text-slate-900">Sign in</h1>
        <SignInForm />
      </div>
    </div>
  );
}
