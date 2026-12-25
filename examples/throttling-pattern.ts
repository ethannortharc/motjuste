import { createServer } from "node:http";

const LIMIT = 4;
const WINDOW_MS = 1_000;

const used = new Map<string, number>();
let windowStart = Date.now();

function admit(client: string): boolean {
  const now = Date.now();
  if (now - windowStart >= WINDOW_MS) {
    used.clear(); // a new window gives every client a fresh allowance
    windowStart = now;
  }
  const count = used.get(client) ?? 0;
  if (count >= LIMIT) return false; // allowance spent: refuse before any work is done
  used.set(client, count + 1);
  return true;
}

const tides = { harbour: "Skerry", high: "06:14", low: "12:31" };

createServer((req, res) => {
  const client = String(req.headers["x-client-id"] ?? req.socket.remoteAddress);

  if (!admit(client)) {
    res.writeHead(429, { "Retry-After": "1" }); // tell the caller when to come back
    res.end("Too Many Requests");
    return;
  }

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(tides));
}).listen(8080);
