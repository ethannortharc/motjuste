// The built site with its Worker, on a free port, for one test file. PostHog is played by a small
// server that keeps the events it gets, so no test ever reaches the real one.
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { spawn } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import http from "node:http";
import net from "node:net";

const env = { ...process.env, CI: "true", WRANGLER_SEND_METRICS: "false" };
const free = () => new Promise((ok) => { const s = net.createServer().listen(0, "127.0.0.1", () => { const { port } = s.address(); s.close(() => ok(port)); }); });

export async function start() {
  assert.ok(existsSync("dist/words.json"), "run npm run build first");
  const state = mkdtempSync(join(tmpdir(), "motjuste-test-")), got = [];
  const posthog = http.createServer((q, a) => { let s = ""; q.setEncoding("utf8").on("data", (d) => (s += d)).on("end", () => { got.push(JSON.parse(s)); a.writeHead(200, { "Content-Type": "application/json" }).end("{}"); }); });
  await new Promise((ok) => posthog.listen(0, "127.0.0.1", ok));
  const port = await free(), base = `http://127.0.0.1:${port}`, vars = { COUNTED_SITE: "127.0.0.1", POSTHOG_HOST: `http://127.0.0.1:${posthog.address().port}`, POSTHOG_TOKEN: "phc_test" };
  const run = spawn("npx", ["wrangler", "dev", "--port", String(port), "--persist-to", state, ...Object.entries(vars).flatMap(([k, v]) => ["--var", `${k}:${v}`]), "--show-interactive-dev-session=false"], { env, stdio: "ignore", detached: true });
  const stop = () => { try { process.kill(-run.pid); } catch { /* gone already */ } rmSync(state, { recursive: true, force: true }); posthog.closeAllConnections(); posthog.close(); };
  for (let i = 0; i < 120; i++) { try { if ((await fetch(base + "/words.json")).ok) return { base, stop, got }; } catch { /* not up yet */ } await new Promise((r) => setTimeout(r, 500)); }
  stop(); throw new Error("wrangler dev did not start");
}
