import { PrismaClient, Role, SurveyStatus } from "@prisma/client";
import { surveyQuestions } from "../lib/constants/survey";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = "admin@hame.local";
  const researcherEmail = "researcher@hame.local";
  const reviewerEmail = "reviewer@hame.local";

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      name: "Admin User",
      role: Role.ADMIN
    }
  });

  await prisma.user.upsert({
    where: { email: researcherEmail },
    update: {},
    create: {
      email: researcherEmail,
      name: "Researcher",
      role: Role.RESEARCHER
    }
  });

  await prisma.user.upsert({
    where: { email: reviewerEmail },
    update: {},
    create: {
      email: reviewerEmail,
      name: "Reviewer",
      role: Role.REVIEWER
    }
  });

  await prisma.survey.upsert({
    where: { slug: "default" },
    update: {},
    create: {
      slug: "default",
      title: "Hybrid AI Misinformation Survey",
      description:
        "25-item instrument capturing experiences with AI, exposure to misinformation, and perceptions of hybrid workflows.",
      status: SurveyStatus.PUBLISHED,
      schemaJson: { questions: surveyQuestions }
    }
  });

  const documents = [
    {
      title: "AI Literacy Guide",
      mime: "text/markdown",
      sourceUrl: "https://example.com/ai-literacy",
      chunks: [
        "Artificial intelligence can help learners personalize study plans when guided by educators.",
        "Critical thinking and media literacy are essential defenses against misinformation."
      ]
    },
    {
      title: "Media Fact-Checking",
      mime: "text/markdown",
      sourceUrl: "https://example.com/media-facts",
      chunks: [
        "Fact-checking requires verifying claims against multiple credible sources.",
        "Contextual information often determines whether a claim is misleading."
      ]
    },
    {
      title: "Educational Policy Brief",
      mime: "text/markdown",
      sourceUrl: "https://example.com/policy-brief",
      chunks: [
        "Policies encourage responsible adoption of AI with human oversight in classrooms.",
        "Stakeholders expect transparency when AI systems flag instructional materials."
      ]
    }
  ];

  for (const doc of documents) {
    const created = await prisma.document.upsert({
      where: { title: doc.title },
      update: {},
      create: {
        title: doc.title,
        mime: doc.mime,
        sourceUrl: doc.sourceUrl,
        status: "READY"
      }
    });
    let position = 0;
    for (const text of doc.chunks) {
      await prisma.chunk.upsert({
        where: { id: `${created.id}-${position}` },
        update: { text },
        create: {
          id: `${created.id}-${position}`,
          documentId: created.id,
          text,
          position,
          embedding: new Array(1536).fill(position / 10) as never
        }
      });
      position += 1;
    }
    await prisma.document.update({ where: { id: created.id }, data: { status: "EMBEDDED" } });
  }

  console.log("Seed data created.");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
