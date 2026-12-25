import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const words = z.object({ zh: z.string().optional(), en: z.string() });
const both = z.object({ zh: z.string().optional(), en: z.string().optional() });

/** One word per file in ../terms. The fields are the contract with contributors. */
const terms = defineCollection({
  loader: glob({ pattern: "*.md", base: "../terms" }),
  schema: z.object({
    id: z.string().regex(/^mj-[0-9a-z]{8}$/),
    slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
    name: words,
    type: z.enum(["visual-style", "ui-pattern", "motion", "code-pattern", "methodology", "protocol", "writing", "sound"]),
    domains: z.array(z.string()).min(1),
    definition: both,
    checklist: z.array(z.object({ id: z.string(), zh: z.string().optional(), en: z.string().optional(), src: z.string().optional() })),
    confusables: z.array(z.object({ term: z.string(), boundary: both, src: z.string().optional() })).default([]),
    aliases: z.array(z.object({ text: z.string(), lang: z.string(), src: z.string().optional() })).default([]),
    snippets: z.array(z.object({ text: z.string(), lang: z.string(), model: z.string().optional(), src: z.string().optional() })).default([]),
    relations: z.record(z.string(), z.array(z.string())).default({}),
    coined: z.boolean().default(false),
    provenance: z.record(z.string(), z.string())
  })
});

/** The longer text of a word for its Chinese page; the English one is the body of the word's own file. */
const zh = defineCollection({ loader: glob({ pattern: "*.md", base: "../terms/zh" }) });

export const collections = { terms, zh };
