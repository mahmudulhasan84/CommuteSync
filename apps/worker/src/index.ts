import http from "node:http";
import type { WorkerWakePayload } from "@commutesync/core";
import { createAndStartBoss, enqueueJob, stopBoss } from "./boss.js";

const PORT = Number(process.env.PORT ?? process.env.WORKER_PORT ?? 4000);
const WORKER_SECRET = process.env.WORKER_SECRET ?? "";

export function isAuthorizedWakeRequest(
  providedSecret: string | string[] | undefined,
  expectedSecret: string
): boolean {
  if (!expectedSecret) return false;
  if (typeof providedSecret !== "string") return false;
  return providedSecret === expectedSecret;
}

async function bootstrap() {
  const boss = await createAndStartBoss();
  console.log("[worker] pg-boss started on DIRECT_URL");

  const server = http.createServer(async (req, res) => {
    const url = req.url ?? "/";

    if (req.method === "GET" && url === "/health") {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(
        JSON.stringify({
          ok: true,
          service: "commutesync-worker",
          timezone: process.env.APP_TIMEZONE ?? "Asia/Dhaka",
          timestamp: new Date().toISOString(),
        })
      );
      return;
    }

    if (req.method === "POST" && url === "/wake") {
      if (!isAuthorizedWakeRequest(req.headers["x-worker-secret"], WORKER_SECRET)) {
        res.writeHead(401, { "content-type": "application/json" });
        res.end(JSON.stringify({ ok: false, error: "Invalid worker secret" }));
        return;
      }

      let body = "";
      for await (const chunk of req) {
        body += chunk;
      }

      try {
        const payload = JSON.parse(body) as WorkerWakePayload;
        if (!payload?.jobName) {
          res.writeHead(400, { "content-type": "application/json" });
          res.end(JSON.stringify({ ok: false, error: "jobName is required" }));
          return;
        }
        const jobId = await enqueueJob(boss, payload.jobName, payload.data ?? {});
        console.info("[worker:wake] queued job:", payload.jobName, jobId);
        res.writeHead(202, { "content-type": "application/json" });
        res.end(JSON.stringify({ ok: true, queued: payload.jobName, jobId }));
      } catch {
        res.writeHead(400, { "content-type": "application/json" });
        res.end(JSON.stringify({ ok: false, error: "Invalid JSON payload" }));
      }
      return;
    }

    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ ok: false, error: "Not found" }));
  });

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`CommuteSync worker listening on http://0.0.0.0:${PORT}`);
  });

  const shutdown = async (signal: string) => {
    console.info(`[worker] received ${signal}, shutting down gracefully...`);
    server.close();
    await stopBoss();
    process.exit(0);
  };

  process.on("SIGINT", () => void shutdown("SIGINT"));
  process.on("SIGTERM", () => void shutdown("SIGTERM"));
}

// Only start server when executed directly (allows unit testing helpers cleanly)
const isDirectRun =
  typeof process !== "undefined" &&
  Array.isArray(process.argv) &&
  process.argv[1]?.includes("index");

if (isDirectRun) {
  bootstrap().catch((err) => {
    console.error("[worker] fatal startup error:", err);
    process.exit(1);
  });
}
