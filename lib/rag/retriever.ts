import { prisma } from "@/lib/db/client";
import { embedText } from "@/lib/ai/providers";

export async function ingestChunk(documentId: string, text: string, position: number) {
  const embedding = await embedText(text);
  await prisma.chunk.create({
    data: {
      documentId,
      text,
      position,
      embedding: embedding as never
    }
  });
}

function cosineSimilarity(a: number[], b: number[]) {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  return dot / (Math.sqrt(normA) * Math.sqrt(normB) + 1e-8);
}

export async function searchSimilar(text: string, limit = 5) {
  const embedding = await embedText(text);
  const chunks = await prisma.chunk.findMany({ include: { document: true }, take: 200 });
  const scored = chunks
    .map((chunk) => ({
      id: chunk.id,
      text: chunk.text,
      similarity: cosineSimilarity(embedding, chunk.embedding as unknown as number[]),
      document: chunk.document
    }))
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, limit);
  return scored;
}
