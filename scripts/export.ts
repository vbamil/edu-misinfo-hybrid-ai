import { prisma } from "../lib/db/client";

async function main() {
  const responses = await prisma.surveyResponse.findMany({
    include: { participant: true, survey: true }
  });
  console.log(JSON.stringify(responses, null, 2));
}

main().finally(async () => {
  await prisma.$disconnect();
});
