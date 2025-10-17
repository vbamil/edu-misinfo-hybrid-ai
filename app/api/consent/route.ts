import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/client";
import { newParticipantCode } from "@/lib/utils/id";
import { rateLimit } from "@/lib/rate-limit/simple";

export async function POST(request: Request) {
  const { consentVersion, accepted } = await request.json();
  const limiter = rateLimit(`consent:${request.headers.get("user-agent") ?? "anon"}`, 5, 60_000);
  if (!limiter.success) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }
  if (!accepted) {
    return NextResponse.json({ error: "Consent is required" }, { status: 400 });
  }

  const participant = await prisma.participant.create({
    data: {
      participantCode: newParticipantCode(),
      consentVersion,
      consentAcceptedAt: new Date()
    }
  });

  const response = NextResponse.json({ participantId: participant.id });
  response.cookies.set("participant", participant.id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30
  });
  return response;
}
