"use client";

import { signIn } from "next-auth/react";
import { useEffect, useState } from "react";

interface Provider {
  id: string;
  name: string;
  type: string;
}

export function SignInForm() {
  const [providers, setProviders] = useState<Record<string, Provider>>({});
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      const res = await fetch("/api/auth/providers");
      const data = await res.json();
      setProviders(data);
    };
    void load();
  }, []);

  const emailProvider = Object.values(providers).find((provider) => provider.type === "email");
  const googleProvider = Object.values(providers).find((provider) => provider.id === "google");

  return (
    <div className="space-y-6">
      {emailProvider ? (
        <form
          className="space-y-3"
          onSubmit={async (event) => {
            event.preventDefault();
            setLoading(true);
            await signIn(emailProvider.id, { email, callbackUrl: "/dashboard" });
            setLoading(false);
          }}
        >
          <label className="text-sm font-semibold text-slate-700" htmlFor="email">
            Email address
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-800 shadow-sm focus-visible:ring-2 focus-visible:ring-brand-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-brand-700 disabled:opacity-60"
          >
            {loading ? "Sending link..." : "Send magic link"}
          </button>
        </form>
      ) : null}
      {googleProvider ? (
        <button
          type="button"
          onClick={() => signIn(googleProvider.id, { callbackUrl: "/dashboard" })}
          className="w-full rounded-full border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-700 shadow-md transition hover:bg-slate-50"
        >
          Continue with Google
        </button>
      ) : null}
    </div>
  );
}
