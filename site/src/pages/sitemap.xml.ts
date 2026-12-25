import type { APIRoute } from "astro";
import { GROUPS } from "../lib/groups";
import { LANGS, href } from "../lib/i18n";
import { allTerms } from "../lib/terms";

export const GET: APIRoute = async ({ site }) => {
  const paths = ["/", "/about/", ...GROUPS.map((g) => `/${g.id}/`), ...(await allTerms()).map((t) => `/terms/${t.slug}/`)];
  const abs = (l: "en" | "zh", p: string) => new URL(href(l, p), site).href;
  const one = (p: string) => LANGS.map((l) => `<url><loc>${abs(l, p)}</loc><xhtml:link rel="alternate" hreflang="en" href="${abs("en", p)}"/><xhtml:link rel="alternate" hreflang="zh-CN" href="${abs("zh", p)}"/></url>`).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${paths.map(one).join("\n")}\n</urlset>\n`, { headers: { "Content-Type": "application/xml" } });
};
