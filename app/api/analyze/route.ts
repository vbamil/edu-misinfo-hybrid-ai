import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/client";
import { runAnalysisJob } from "@/lib/rag/pipeline";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";
import { Role } from "@prisma/client";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user || (session.user.role !== Role.ADMIN && session.user.role !== Role.RESEARCHER)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { claimId } = await request.json();
  const job = await prisma.analysisJob.create({
    data: {
      claimId,
      model: process.env.OPENAI_API_KEY ? "openai" : "mock"
    }
  });
  const result = await runAnalysisJob(job.id);
  return NextResponse.json({ jobId: job.id, result });
}
