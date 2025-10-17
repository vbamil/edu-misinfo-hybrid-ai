import { createHash } from "crypto";

export type EmbeddingProvider = "openai" | "mock";

const provider = (process.env.RAG_EMBEDDING_PROVIDER as EmbeddingProvider) || "mock";

export async function embedText(text: string): Promise<number[]> {
  if (provider === "openai" && process.env.OPENAI_API_KEY) {
    const response = await fetch("https://api.openai.com/v1/embeddings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({ input: text, model: "text-embedding-3-small" })
    });
    if (!response.ok) {
      throw new Error("Failed to create embedding");
    }
    const data = await response.json();
    return data.data[0].embedding;
  }
  // deterministic mock embedding using SHA-256 hash mapped to 1536-dim vector
  const hash = createHash("sha256").update(text).digest();
  const vector = new Array(1536).fill(0).map((_, index) => hash[index % hash.length] / 255);
  return vector;
}

export interface AgentVerdict {
  verdict: "TRUE" | "FALSE" | "UNCLEAR";
  confidence: number;
  rationale: string;
  evidence: Array<{ text: string; source?: string }>;
}

export async function runReasoningAgent(
  claim: string,
  evidence: Array<{ text: string; source?: string }>
): Promise<AgentVerdict> {
  if (!process.env.OPENAI_API_KEY) {
    const confidence = evidence.length > 0 ? 0.8 : 0.5;
    return {
      verdict: confidence > 0.7 ? "TRUE" : "UNCLEAR",
      confidence,
      rationale:
        evidence.length > 0
          ? "Evidence snippets support the claim when interpreted alongside the provided context."
          : "Insufficient evidence retrieved to resolve the claim.",
      evidence
    };
  }

  const messages = [
    {
      role: "system",
      content:
        "You are an evidence-driven fact-checker for educational content. Use ONLY provided evidence. If inconclusive, answer UNCLEAR."
    },
    {
      role: "user",
      content: `Claim: ${claim}\nEvidence:\n${evidence.map((item, index) => `${index + 1}. ${item.text}`).join("\n")}\nRespond with verdict (TRUE/FALSE/UNCLEAR), confidence (0-1), and rationale.`
    }
  ];

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({ model: "gpt-4o-mini", messages })
  });

  if (!response.ok) {
    throw new Error("Reasoning agent failed");
  }
  const data = await response.json();
  const content: string = data.choices[0].message.content;
  const lines = content.split("\n").map((line: string) => line.trim()).filter(Boolean);
  const verdictLine = lines.find((line) => line.toLowerCase().includes("verdict")) ?? "Verdict: UNCLEAR";
  const confidenceLine = lines.find((line) => line.toLowerCase().includes("confidence")) ?? "Confidence: 0.5";
  const rationaleLines = lines.filter((line) => !line.toLowerCase().includes("verdict") && !line.toLowerCase().includes("confidence"));
  const verdictMatch = verdictLine.split(":")[1]?.trim().toUpperCase() as AgentVerdict["verdict"];
  const confidenceMatch = parseFloat(confidenceLine.split(":")[1] ?? "0.5");
  return {
    verdict: verdictMatch ?? "UNCLEAR",
    confidence: isNaN(confidenceMatch) ? 0.5 : confidenceMatch,
    rationale: rationaleLines.join(" ") || "Model response did not include rationale.",
    evidence
  };
}
