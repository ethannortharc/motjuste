const STEP = 1 / 120; // seconds of game time per update, on every machine
const SPEED = 80;
const JUMP = 320;
const GRAVITY = 1280;

const ctx = document.querySelector("canvas")!.getContext("2d")!;
const keys = new Set<string>();
addEventListener("keydown", (e) => keys.add(e.code));
addEventListener("keyup", (e) => keys.delete(e.code));

const frog = { x: 0, y: 0, vy: 0 };

function update(hop: boolean, dt: number): void {
  if (hop && frog.y === 0) frog.vy = JUMP;
  if (frog.y === 0 && frog.vy === 0) return;
  frog.x += SPEED * dt;
  frog.y = Math.max(0, frog.y + frog.vy * dt);
  frog.vy = frog.y === 0 ? 0 : frog.vy - GRAVITY * dt;
}

function draw(): void {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.fillRect(frog.x, 100 - frog.y, 12, 9);
}

let previous = performance.now();
let lag = 0;

function frame(now: number): void {
  lag += Math.min((now - previous) / 1000, 0.25);
  previous = now;

  const hop = keys.has("ArrowRight"); // 1. read input
  for (; lag >= STEP; lag -= STEP) update(hop, STEP); // 2. update until game time catches up with real time
  draw(); // 3. draw one frame

  requestAnimationFrame(frame); // and round again
}
requestAnimationFrame(frame);
