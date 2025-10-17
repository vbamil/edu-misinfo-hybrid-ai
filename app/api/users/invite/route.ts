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
  const { email, role } = await request.json();
  await prisma.user.upsert({
    where: { email },
    update: { role },
    create: { email, role }
  });
  return NextResponse.json({ ok: true });
}
