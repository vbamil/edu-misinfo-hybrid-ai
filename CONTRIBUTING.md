# Contributing to HAME

We welcome thoughtful contributions that respect participant privacy and research ethics.

## Development Workflow

1. Fork or create a feature branch from `main`.
2. Run `npm install` and ensure PostgreSQL is configured locally.
3. Write tests (Vitest / Playwright) to cover your changes.
4. Run `npm run lint`, `npm run test`, and `npm run test:e2e` (when applicable).
5. Submit a pull request with a clear description and reference to relevant issues.

## Coding Standards

- Use TypeScript throughout the codebase.
- Keep consent-related logic free of PII and avoid logging raw response bodies.
- Use shadcn/ui-inspired patterns for UI components (rounded corners, accessible focus states).
- Prefer server-side rendering for dashboard pages with data requirements.
- Follow the existing directory structure: `app/`, `components/`, `lib/`, `prisma/`, `tests/`.

## Branch Naming

Use the format `feature/<slug>` or `fix/<slug>` (e.g., `feature/hitl-approvals`).

## Commit Messages

- Imperative tone (e.g., `Add consent PDF generator`).
- Group related changes to minimize noise.

## Pull Request Checklist

- [ ] Include screenshots for UI changes when applicable.
- [ ] Update documentation (README, docs pages) if behavior changes.
- [ ] Ensure lint/test/e2e checks pass.
- [ ] Highlight any IRB/privacy considerations in the PR description.

Thank you for supporting ethical research! 🙌
