import { prisma } from "../lib/db/client";

async function main() {
  const months = Number(process.env.RETENTION_MONTHS ?? 12);
  const cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - months);
  const deleted = await prisma.surveyResponse.deleteMany({
    where: { submittedAt: { lt: cutoff } }
  });
  console.log(`Deleted ${deleted.count} survey responses older than ${months} months.`);
}

main().finally(async () => {
  await prisma.$disconnect();
});
