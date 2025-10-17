# Methods

1. Collect consent and survey responses via consent-gated flow.
2. Ingest supporting corpora (PDF/URLs/text) into pgvector-backed chunk store.
3. Submit claims to the analysis pipeline, which retrieves relevant evidence and runs the reasoning agent.
4. Escalate low-confidence or `UNCLEAR` verdicts to human reviewers for adjudication.
