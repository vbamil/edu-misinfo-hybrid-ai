import { describe, expect, it } from "vitest";
import { consentSchema } from "@/lib/validation/consent";

describe("consent schema", () => {
  it("accepts yes", () => {
    expect(consentSchema.parse({ consent: "yes" })).toEqual({ consent: "yes" });
  });

  it("rejects missing value", () => {
    expect(() => consentSchema.parse({})).toThrow();
  });
});
