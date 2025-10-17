import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/client";

export async function POST(request: Request) {
  const { wantsResults, email } = await request.json();
  const participantId = cookies().get("participant")?.value;
  if (!participantId) {
    return NextResponse.json({ error: "No participant" }, { status: 403 });
  }
  if (!wantsResults) {
    return NextResponse.json({ ok: true });
  }
  if (!email) {
    return NextResponse.json({ error: "Email required" }, { status: 400 });
  }
  await prisma.optInContact.upsert({
    where: { participantId },
    update: { email },
    create: { participantId, email }
  });
  return NextResponse.json({ ok: true });
}
