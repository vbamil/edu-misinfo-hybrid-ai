import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/client";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";
import { Role } from "@prisma/client";

function toCsv(rows: Array<Record<string, unknown>>) {
  const headers = Object.keys(rows[0] ?? {});
  const csvRows = [headers.join(",")];
  for (const row of rows) {
    csvRows.push(headers.map((header) => JSON.stringify(row[header] ?? "")).join(","));
  }
  return csvRows.join("\n");
}

export async function GET(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user || (session.user.role !== Role.ADMIN && session.user.role !== Role.RESEARCHER)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const url = new URL(request.url);
  const format = url.searchParams.get("format") ?? "json";
  const responses = await prisma.surveyResponse.findMany({
    include: { participant: true, survey: true }
  });
  const rows = responses.map((response) => ({
    survey: response.survey.title,
    participantCode: response.participant.participantCode,
    submittedAt: response.submittedAt.toISOString(),
    answers: JSON.stringify(response.answersJson)
  }));
  if (format === "csv") {
    return new NextResponse(toCsv(rows), {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": "attachment; filename=survey-export.csv"
      }
    });
  }
  return NextResponse.json({ rows });
}
