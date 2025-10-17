import { ReactNode } from "react";

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="space-y-6 rounded-3xl bg-white p-10 shadow-xl">
        {children}
      </div>
    </div>
  );
}
