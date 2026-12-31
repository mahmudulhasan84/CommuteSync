/**
 * A-08: Strips DB URLs, passwords, and secrets from job error output
 * before displaying the last 20 jobs on the Moderator dashboard.
 */
export function sanitizeJobError(raw: unknown): string | null {
  if (!raw) return null;
  const text = typeof raw === "string" ? raw : JSON.stringify(raw);
  if (!text) return null;

  return text
    .replace(/postgres(?:ql)?:\/\/[^\s"'`]+/gi, "[REDACTED_DB_URL]")
    .replace(/(secret|password|token|key)\s*[:=]\s*["']?[^\s"',}]+["']?/gi, "$1=[REDACTED]")
    .slice(0, 300);
}
