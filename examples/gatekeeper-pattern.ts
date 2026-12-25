import express from "express";
import { Queue } from "bullmq";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { z } from "zod";

// The only public host. It holds no database credentials, just the queue address.
const refills = new Queue("refills", {
  connection: { host: process.env.INTERNAL_QUEUE_HOST, port: 6379 },
});
const keys = createRemoteJWKSet(new URL(process.env.JWKS_URL!));

const RefillRequest = z
  .object({
    prescriptionId: z.string().uuid(),
    tablets: z.number().int().min(1).max(90),
    note: z
      .string()
      .max(200)
      .default("")
      .transform((s) => s.replace(/[^\p{L}\p{N} .,'-]/gu, "")),
  })
  .strict();

const app = express();
app.use(express.json({ limit: "4kb" }));

app.post("/refills", async (req, res) => {
  const token = req.headers.authorization?.replace(/^Bearer /, "") ?? "";
  const session = await jwtVerify(token, keys, { audience: "refills" }).catch(() => null);
  if (!session?.payload.sub) return void res.sendStatus(401);

  // 9,000 tablets is turned away here, before any trusted code runs.
  const refill = RefillRequest.safeParse(req.body);
  if (!refill.success) return void res.sendStatus(400);

  // Only the checked, cleaned request crosses into the private network.
  await refills.add("refill", { patientId: session.payload.sub, ...refill.data });
  res.sendStatus(202);
});

app.listen(8080);
