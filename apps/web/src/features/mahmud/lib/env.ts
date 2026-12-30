/**
 * H-09: Startup environment variable validator.
 * Reports ONLY missing variable names — never logs secret values.
 */
const REQUIRED_WEB_ENV = [
  "DATABASE_URL",
  "DIRECT_URL",
  "BETTER_AUTH_SECRET",
  "BETTER_AUTH_URL",
] as const;

export function checkRequiredWebEnv(env: Record<string, string | undefined> = process.env): {
  ok: boolean;
  missing: string[];
} {
  const missing = REQUIRED_WEB_ENV.filter((key) => !env[key] || env[key]!.trim() === "");
  return { ok: missing.length === 0, missing: [...missing] };
}

export function isProductionMode(env: Record<string, string | undefined> = process.env): boolean {
  return env.NODE_ENV === "production";
}
