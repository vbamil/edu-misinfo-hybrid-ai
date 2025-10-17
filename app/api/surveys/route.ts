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
  const { title, slug, status, schemaJson } = await request.json();
  const survey = await prisma.survey.create({
    data: {
      title,
      slug,
      status,
      schemaJson,
      createdById: session.user.id
    }
  });
  return NextResponse.json({ survey });
}
