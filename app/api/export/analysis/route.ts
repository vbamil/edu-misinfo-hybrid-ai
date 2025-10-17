import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/client";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";
import { Role } from "@prisma/client";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user || (session.user.role !== Role.ADMIN && session.user.role !== Role.RESEARCHER && session.user.role !== Role.REVIEWER)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const jobs = await prisma.analysisJob.findMany({ include: { claim: true } });
  const rows = jobs.map((job) => ({
    id: job.id,
    claim: job.claim.text,
    status: job.status,
    verdict: job.verdict,
    confidence: job.confidence,
    rationale: job.rationale,
    evidence: job.evidenceJson
  }));
  return NextResponse.json({ rows });
}
