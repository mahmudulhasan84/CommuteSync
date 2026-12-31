import { describe, expect, it } from "vitest";
import { sanitizeJobError } from "../packages/core/src";

describe("A-08: Worker Deploy & Job Monitor", () => {
  it("redacts PostgreSQL URLs, passwords, and secrets from error output", () => {
    const raw =
      'Connection failed for postgresql://postgres:superSecret123@db.neon.tech:5432/commutesync with WORKER_SECRET=my-secret-key';
    const sanitized = sanitizeJobError(raw);
    expect(sanitized).not.toContain("superSecret123");
    expect(sanitized).not.toContain("my-secret-key");
    expect(sanitized).toContain("[REDACTED_DB_URL]");
  });
});
