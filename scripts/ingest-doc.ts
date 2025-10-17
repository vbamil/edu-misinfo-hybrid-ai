import { prisma } from "../lib/db/client";
import { embedText } from "../lib/ai/providers";

async function main() {
  const [title, ...rest] = process.argv.slice(2);
  if (!title || rest.length === 0) {
    console.error("Usage: ts-node scripts/ingest-doc.ts <title> <text>");
    process.exit(1);
  }
  const text = rest.join(" ");
  const document = await prisma.document.create({
    data: {
      title,
      mime: "text/plain",
      status: "READY"
    }
  });
  const embedding = await embedText(text);
  await prisma.chunk.create({
    data: {
      documentId: document.id,
      text,
      position: 0,
      embedding: embedding as never
    }
  });
  await prisma.document.update({ where: { id: document.id }, data: { status: "EMBEDDED" } });
  console.log(`Ingested document ${document.title}`);
}

main().finally(async () => {
  await prisma.$disconnect();
});
