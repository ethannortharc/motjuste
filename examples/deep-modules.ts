import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
import { gunzipSync, gzipSync } from "node:zlib";
import type { Disk } from "./disk"; // write(id, data) and read(id), both async

export class PhotoArchive {
  constructor(private readonly disks: Disk[], private readonly key: Buffer) {}

  // Half of the interface: one photo in, one id out.
  async save(photo: Buffer): Promise<string> {
    const id = createHash("sha256").update(photo).digest("hex");
    const sealed = this.seal(gzipSync(photo));
    await Promise.all(this.disks.map((d) => this.retry(() => d.write(id, sealed))));
    return id;
  }

  // The other half. Copies, keys and compression never reach the caller.
  async load(id: string): Promise<Buffer> {
    const sealed = await Promise.any(this.disks.map((d) => d.read(id)));
    return gunzipSync(this.unseal(sealed));
  }

  // Hidden decisions: cipher, byte layout and retry count can change freely.
  private seal(data: Buffer): Buffer {
    const iv = randomBytes(12);
    const cipher = createCipheriv("aes-256-gcm", this.key, iv);
    const body = Buffer.concat([cipher.update(data), cipher.final()]);
    return Buffer.concat([iv, cipher.getAuthTag(), body]);
  }

  private unseal(sealed: Buffer): Buffer {
    const decipher = createDecipheriv("aes-256-gcm", this.key, sealed.subarray(0, 12));
    decipher.setAuthTag(sealed.subarray(12, 28));
    return Buffer.concat([decipher.update(sealed.subarray(28)), decipher.final()]);
  }

  private async retry<T>(job: () => Promise<T>, left = 3): Promise<T> {
    return job().catch((err) => (left > 1 ? this.retry(job, left - 1) : Promise.reject(err)));
  }
}
