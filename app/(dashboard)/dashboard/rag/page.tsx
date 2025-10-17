import { prisma } from "@/lib/db/client";
import { ClaimsPanel } from "@/components/dashboard/ClaimsPanel";

export default async function RagPage() {
  const documents = await prisma.document.findMany({ orderBy: { createdAt: "desc" }, take: 20 });
  const claims = await prisma.claim.findMany({ orderBy: { createdAt: "desc" }, take: 20 });
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">RAG & Analysis</h1>
        <p className="text-sm text-slate-500">
          Upload documents, submit claims, and trigger hybrid analysis runs.
        </p>
      </div>
      <ClaimsPanel
        documents={documents.map((doc) => ({
          id: doc.id,
          title: doc.title,
          status: doc.status,
          createdAt: doc.createdAt.toISOString()
        }))}
        claims={claims.map((claim) => ({
          id: claim.id,
          text: claim.text,
          createdAt: claim.createdAt.toISOString()
        }))}
      />
    </div>
  );
}
