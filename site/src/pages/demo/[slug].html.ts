import type { APIRoute } from "astro";
import { allTerms } from "../../lib/terms";

/** The demos as they are in ../demos, served with a policy of their own (public/_headers). */
export const getStaticPaths = async () => (await allTerms()).filter((t) => t.demo).map((t) => ({ params: { slug: t.slug }, props: { html: t.demo!.html } }));
export const GET: APIRoute = ({ props }) => new Response(props.html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
