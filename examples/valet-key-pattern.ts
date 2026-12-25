// app.ts
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { findBoat } from "./boats";

const store = new S3Client({
  region: "eu-north-1",
  requestChecksumCalculation: "WHEN_REQUIRED",
});

export async function requestUpload(req: Request): Promise<Response> {
  const boat = await findBoat(req.headers.get("authorization"));
  if (!boat) return new Response("Unknown boat", { status: 401 });

  // The key opens one drawer, for writing only.
  const upload = new PutObjectCommand({
    Bucket: "whale-song",
    Key: `drawers/${boat.drawer}.wav`,
  });
  // Signed locally: the store can validate it without asking the app.
  const url = await getSignedUrl(store, upload, { expiresIn: 15 * 60 });
  return Response.json({ url });
}

// boat.ts
export async function sendRecording(recording: Blob, session: string) {
  const res = await fetch("/uploads", {
    method: "POST",
    headers: { authorization: `Bearer ${session}` },
  });
  if (!res.ok) throw new Error(`No key issued: ${res.status}`);
  const { url } = await res.json();

  // All 4 GB go straight to the store; the app never sees them.
  const sent = await fetch(url, { method: "PUT", body: recording });
  if (!sent.ok) throw new Error(`Store refused the key: ${sent.status}`);
}
