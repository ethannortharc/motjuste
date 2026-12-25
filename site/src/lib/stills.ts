import { existsSync, readdirSync } from "node:fs";

/** Small pictures of the demos Safari takes long to paint: public/still/<slug>-<8 hex of the demo>.jpg, drawn by tools/stills.cjs. */
const files = existsSync("public/still") ? readdirSync("public/still").filter((f) => f.endsWith(".jpg")) : [];
const bySlug = new Map(files.map((f) => [f.slice(0, -13), `/still/${f}`]));
export const stillOf = (slug: string): string | undefined => bySlug.get(slug);
