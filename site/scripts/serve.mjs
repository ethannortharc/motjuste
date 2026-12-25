// The built site as it runs on Cloudflare, on this machine: pages, headers and
// the Worker. Needs no account. Nothing is counted unless --count is given.
//   npm run build && npm run serve [-- --port 4331] [--ip 127.0.0.1] [--count]
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";

if (!existsSync("dist/index.html")) { console.error("dist/ is empty: run npm run build first"); process.exit(1); }
const args = process.argv.slice(2), at = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const port = at("--port", "4331"), ip = at("--ip", "127.0.0.1"), count = args.includes("--count");
console.log(`http://${ip}:${port}/zh/   ${count ? "visits under this address go to PostHog" : "nothing is counted"}`);
const run = spawn("npx", ["wrangler", "dev", "--port", port, "--ip", ip, "--show-interactive-dev-session=false", ...(count ? ["--var", `COUNTED_SITE:${ip}`] : [])], { env: { ...process.env, CI: "true", WRANGLER_SEND_METRICS: "false" }, stdio: ["ignore", "inherit", "inherit"] });
for (const s of ["SIGINT", "SIGTERM"]) process.on(s, () => run.kill(s));
run.on("exit", (c) => process.exit(c ?? 0));
