CREATE EXTENSION IF NOT EXISTS vector;

CREATE TYPE "Role" AS ENUM ('ADMIN', 'RESEARCHER', 'REVIEWER');
CREATE TYPE "SurveyStatus" AS ENUM ('DRAFT', 'PUBLISHED');
CREATE TYPE "DocumentStatus" AS ENUM ('READY', 'EMBEDDED');
CREATE TYPE "AnalysisStatus" AS ENUM ('PENDING', 'RUNNING', 'HITL', 'APPROVED', 'REJECTED');
CREATE TYPE "Verdict" AS ENUM ('TRUE', 'FALSE', 'UNCLEAR');

CREATE TABLE "User" (
  "id" TEXT PRIMARY KEY,
  "name" TEXT,
  "email" TEXT UNIQUE,
  "role" "Role" NOT NULL DEFAULT 'RESEARCHER',
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE "Account" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
  "type" TEXT NOT NULL,
  "provider" TEXT NOT NULL,
  "providerAccountId" TEXT NOT NULL,
  "refresh_token" TEXT,
  "access_token" TEXT,
  "expires_at" INTEGER,
  "token_type" TEXT,
  "scope" TEXT,
  "id_token" TEXT,
  "session_state" TEXT,
  UNIQUE ("provider", "providerAccountId")
);

CREATE TABLE "Session" (
  "id" TEXT PRIMARY KEY,
  "sessionToken" TEXT NOT NULL UNIQUE,
  "userId" TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
  "expires" TIMESTAMPTZ NOT NULL
);

CREATE TABLE "VerificationToken" (
  "identifier" TEXT NOT NULL,
  "token" TEXT NOT NULL UNIQUE,
  "expires" TIMESTAMPTZ NOT NULL,
  UNIQUE ("identifier", "token")
);

CREATE TABLE "Participant" (
  "id" TEXT PRIMARY KEY,
  "participantCode" TEXT NOT NULL UNIQUE,
  "consentVersion" TEXT NOT NULL,
  "consentAcceptedAt" TIMESTAMPTZ NOT NULL,
  "withdrewAt" TIMESTAMPTZ
);

CREATE TABLE "OptInContact" (
  "id" TEXT PRIMARY KEY,
  "participantId" TEXT NOT NULL REFERENCES "Participant"("id") ON DELETE CASCADE,
  "email" TEXT NOT NULL,
  "consentAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE ("participantId")
);

CREATE TABLE "Survey" (
  "id" TEXT PRIMARY KEY,
  "slug" TEXT NOT NULL UNIQUE,
  "title" TEXT NOT NULL,
  "description" TEXT,
  "status" "SurveyStatus" NOT NULL DEFAULT 'DRAFT',
  "schemaJson" JSONB NOT NULL,
  "createdById" TEXT REFERENCES "User"("id"),
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE "SurveyResponse" (
  "id" TEXT PRIMARY KEY,
  "participantId" TEXT NOT NULL REFERENCES "Participant"("id") ON DELETE CASCADE,
  "surveyId" TEXT NOT NULL REFERENCES "Survey"("id") ON DELETE CASCADE,
  "answersJson" JSONB NOT NULL,
  "submittedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE "Document" (
  "id" TEXT PRIMARY KEY,
  "title" TEXT NOT NULL,
  "sourceUrl" TEXT,
  "fileKey" TEXT,
  "mime" TEXT NOT NULL,
  "status" "DocumentStatus" NOT NULL DEFAULT 'READY',
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE "Chunk" (
  "id" TEXT PRIMARY KEY,
  "documentId" TEXT NOT NULL REFERENCES "Document"("id") ON DELETE CASCADE,
  "text" TEXT NOT NULL,
  "embedding" vector(1536) NOT NULL,
  "position" INTEGER NOT NULL
);

CREATE TABLE "Claim" (
  "id" TEXT PRIMARY KEY,
  "text" TEXT NOT NULL,
  "context" TEXT,
  "createdById" TEXT REFERENCES "User"("id"),
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE "AnalysisJob" (
  "id" TEXT PRIMARY KEY,
  "claimId" TEXT NOT NULL REFERENCES "Claim"("id") ON DELETE CASCADE,
  "participantId" TEXT REFERENCES "Participant"("id"),
  "status" "AnalysisStatus" NOT NULL DEFAULT 'PENDING',
  "model" TEXT NOT NULL,
  "confidence" DOUBLE PRECISION,
  "verdict" "Verdict",
  "rationale" TEXT,
  "evidenceJson" JSONB,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "reviewedById" TEXT REFERENCES "User"("id"),
  "reviewedAt" TIMESTAMPTZ,
  "reviewerNotes" TEXT
);

CREATE TABLE "AuditLog" (
  "id" TEXT PRIMARY KEY,
  "actorId" TEXT REFERENCES "User"("id"),
  "action" TEXT NOT NULL,
  "entity" TEXT NOT NULL,
  "entityId" TEXT NOT NULL,
  "diffJson" JSONB NOT NULL,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE "Setting" (
  "key" TEXT PRIMARY KEY,
  "valueJson" JSONB NOT NULL
);

ALTER TABLE "Survey" ADD CONSTRAINT "Survey_updatedAt_default" DEFAULT NOW() FOR "updatedAt";
ALTER TABLE "AnalysisJob" ADD CONSTRAINT "AnalysisJob_updatedAt_default" DEFAULT NOW() FOR "updatedAt";

