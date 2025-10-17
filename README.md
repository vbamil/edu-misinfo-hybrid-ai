# Hybrid AI Approaches for Misinformation Detection in Education (HAME)

HAME is a Next.js 14 platform built for doctoral research on hybrid human + AI pipelines for misinformation detection in
educational content. The system is IRB-oriented with consent-gated data collection, anonymized storage, configurable data
retention, RAG-driven analysis, and a human-in-the-loop review console.

## Architecture Overview

```
+-------------------+        +-----------------+        +-----------------+
| Next.js App Router|<-----> | NextAuth + RBAC |<-----> | Prisma ORM      |
| (Participants &   |        | (Email + Google)|        | PostgreSQL +    |
| Dashboard)        |        +-----------------+        | pgvector        |
+-------------------+                ^                  +-----------------+
        |                            |                           |
        v                            |                           v
+-------------------+                |                  +-------------------+
| RAG Services      |----------------+----------------->| Analysis Pipeline |
| (Ingestion,       |                                   | (Agent verdicts,  |
| Retrieval)        |<-----------------------------------| HITL escalation)  |
+-------------------+                                   +-------------------+
```

## Features

- Consent-first survey workflow with PDF download and opt-in results.
- Anonymized participant IDs (ULID) and separated email opt-ins.
- Prisma schema aligned with IRB requirements and pgvector embeddings.
- Hybrid AI pipeline (RAG + reasoning agent) with mock mode for development.
- Human-in-the-loop dashboard for reviewers to approve or adjust AI verdicts.
- Governance controls for data retention and export of de-identified datasets.
- Role-based access (Admin, Researcher, Reviewer) enforced via middleware.
- Tests via Vitest and Playwright, plus Husky pre-commit hooks.

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL with the `vector` extension (e.g., Neon, Railway, or local Postgres).

### Environment Variables

Copy `.env.example` to `.env` and fill in the values:

```
cp .env.example .env
```

Required variables before first run:

- `DATABASE_URL`
- `NEXTAUTH_SECRET`
- `EMAIL_FROM` (if using email auth)
- `EMAIL_SERVER_*` (SMTP server details) or configure Google OAuth credentials.

If `OPENAI_API_KEY` is not set, the analysis pipeline runs in deterministic mock mode.

### Database Setup

```
npm install
npx prisma migrate deploy
npx prisma db seed
```

### Development

```
npm run dev
```

Open http://localhost:3000 to access the landing page. Dashboard routes require authentication via magic link or Google
OAuth. Seeded demo users (local only):

- `admin@hame.local` (Admin)
- `researcher@hame.local` (Researcher)
- `reviewer@hame.local` (Reviewer)

### Testing

```
npm run lint
npm run test
npm run test:e2e
```

`npm run test:e2e` uses Playwright and expects the dev server to be available (Playwright config auto-starts `npm run dev`).

### Scripts

- `scripts/ingest-doc.ts` – quick CLI to ingest text documents into the RAG store.
- `scripts/export.ts` – dumps survey responses as JSON.
- `scripts/purge.ts` – manual data retention purge respecting `RETENTION_MONTHS`.

Run with `npx ts-node` or configure package scripts as needed.

### Deployment

1. Provision a managed Postgres instance with pgvector (Neon, Railway, or Render).
2. Set environment variables in Vercel dashboard (matching `.env.example`).
3. `vercel --prod` or connect the repo to Vercel for auto-deploys. The Dockerfile provides a portable container build if
   deploying elsewhere.

## IRB & Ethics Checklist

- ✅ Consent required before survey access (middleware enforces cookie + form gating).
- ✅ Optional opt-in email stored separately from survey answers.
- ✅ Participant code anonymization via ULID.
- ✅ Data retention purge endpoint and CLI script.
- ✅ Exports limited to de-identified CSV/JSON plus agent metadata.
- ✅ Minimal audit trail through Prisma records (user actions captured via API upserts).

## Data Model Summary

Refer to `prisma/schema.prisma` for full schema. Key tables:

- `Participant` – ULID-based participants with consent metadata.
- `Survey` / `SurveyResponse` – survey definitions and de-identified answers.
- `Document` / `Chunk` – RAG corpus with vector embeddings.
- `Claim` / `AnalysisJob` – analysis workflow and verdict tracking.
- `OptInContact` – separate storage for optional emails.
- `AuditLog` – light governance audit entries (extend as needed).

## Governance & Exports

- Use `/dashboard/settings` to trigger immediate purges.
- `/api/export/survey` (JSON/CSV) and `/api/export/analysis` expose de-identified exports.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for coding standards, branch naming, and PR expectations.

## License

[MIT](./LICENSE)
