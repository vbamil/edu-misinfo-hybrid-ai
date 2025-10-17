import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/client";
import { embedText } from "@/lib/ai/providers";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";
import { Role } from "@prisma/client";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user || (session.user.role !== Role.ADMIN && session.user.role !== Role.RESEARCHER)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const formData = await request.formData();
  const title = (formData.get("title") as string) ?? "Untitled";
  const text = (formData.get("text") as string) ?? "";
  if (!text) {
    return NextResponse.json({ error: "Text required" }, { status: 400 });
  }
  const document = await prisma.document.create({
    data: {
      title,
      mime: "text/plain",
      status: "READY"
    }
  });
  const chunks = chunkText(text, 500);
  let position = 0;
  for (const chunk of chunks) {
    const embedding = await embedText(chunk);
    await prisma.chunk.create({
      data: {
        documentId: document.id,
        text: chunk,
        position: position++,
        embedding: embedding as never
      }
    });
  }
  await prisma.document.update({
    where: { id: document.id },
    data: { status: "EMBEDDED" }
  });
  return NextResponse.json({ ok: true, documentId: document.id });
}

function chunkText(text: string, size: number) {
  const sentences = text.split(/(?<=[.!?])\s+/);
  const chunks: string[] = [];
  let current = "";
  for (const sentence of sentences) {
    if ((current + " " + sentence).trim().length > size) {
      chunks.push(current.trim());
      current = sentence;
    } else {
      current += " " + sentence;
    }
  }
  if (current) {
    chunks.push(current.trim());
  }
  return chunks;
}
