import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/client";
import { cookies } from "next/headers";
import { surveySchema } from "@/lib/constants/survey";
import { rateLimit } from "@/lib/rate-limit/simple";

export async function POST(request: Request, { params }: { params: { slug: string } }) {
  const slug = params.slug;
  const participantId = cookies().get("participant")?.value;
  if (!participantId) {
    return NextResponse.json({ error: "Consent required" }, { status: 403 });
  }
  const limiter = rateLimit(`survey:${participantId}`, 3, 60_000);
  if (!limiter.success) {
    return NextResponse.json({ error: "Too many submissions" }, { status: 429 });
  }
  const body = await request.json();
  const survey = await prisma.survey.findUnique({ where: { slug } });
  if (!survey || survey.status !== "PUBLISHED") {
    return NextResponse.json({ error: "Survey not available" }, { status: 404 });
  }
  const answers = surveySchema.safeParse(body.answers ?? body);
  if (!answers.success) {
    return NextResponse.json({ error: "Invalid answers" }, { status: 422 });
  }
  await prisma.surveyResponse.create({
    data: {
      participantId,
      surveyId: survey.id,
      answersJson: answers.data
    }
  });
  return NextResponse.json({ ok: true });
}
