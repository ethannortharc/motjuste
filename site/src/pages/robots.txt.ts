import type { APIRoute } from "astro";
export const GET: APIRoute = ({ site }) => new Response(`User-agent: *\nDisallow: /api/\nDisallow: /demo/\n\nSitemap: ${new URL("/sitemap.xml", site).href}\n`);
