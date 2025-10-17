import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/client";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";
import { Role } from "@prisma/client";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user || (session.user.role !== Role.ADMIN && session.user.role !== Role.RESEARCHER)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const months = Number(process.env.RETENTION_MONTHS ?? 12);
  const cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - months);
  const deleted = await prisma.surveyResponse.deleteMany({
    where: { submittedAt: { lt: cutoff } }
  });
  return NextResponse.json({ deleted: deleted.count });
}
