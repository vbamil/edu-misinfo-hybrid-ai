import "@/styles/globals.css";
import type { Metadata } from "next";
import { ReactNode } from "react";
import { Providers } from "@/app/providers";

export const metadata: Metadata = {
  title: "Hybrid AI Approaches for Misinformation Detection in Education",
  description:
    "Consent-gated research platform for hybrid AI misinformation detection in educational content."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <Providers>
          <div className="min-h-screen flex flex-col">
            <main className="flex-1">{children}</main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
