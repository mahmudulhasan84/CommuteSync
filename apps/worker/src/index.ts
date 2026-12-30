import http from "node:http";
import type { WorkerWakePayload } from "@commutesync/core";

const PORT = Number(process.env.WORKER_PORT ?? 4000);
const WORKER_SECRET = process.env.WORKER_SECRET ?? "";

/**
 * CommuteSync Background Worker (Alamin-owned: A-01 .. A-08).
 * - Exposes GET /health for Render uptime checks
 * - Exposes POST /wake (protected by x-worker-secret) to enqueue pg-boss jobs
 *
 * Note: Connect pg-boss using process.env.DIRECT_URL in A-01.
 */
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
    const providedSecret = req.headers["x-worker-secret"];
    if (WORKER_SECRET && providedSecret !== WORKER_SECRET) {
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
      // TODO (A-01): boss.send(payload.jobName, payload.data)
      console.info("[worker:wake] received job:", payload.jobName);
      res.writeHead(202, { "content-type": "application/json" });
      res.end(JSON.stringify({ ok: true, queued: payload.jobName }));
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
