import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/client";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";
import { AnalysisStatus, Verdict } from "@prisma/client";

export async function POST(request: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { verdict, rationale, notes, status } = await request.json();
  const finalStatus = status === "REJECTED" ? AnalysisStatus.REJECTED : AnalysisStatus.APPROVED;
  await prisma.analysisJob.update({
    where: { id: params.id },
    data: {
      status: finalStatus,
      verdict: verdict as Verdict,
      rationale,
      reviewerNotes: notes,
      reviewedById: session.user.id,
      reviewedAt: new Date()
    }
  });
  return NextResponse.json({ ok: true });
}
