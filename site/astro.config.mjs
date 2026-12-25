import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import { renameSync, rmdirSync } from "node:fs";

// The public address. A fork or a trial build can set its own.
const site = process.env.SITE_URL ?? "https://motjuste.ethanhbzhou.com";

/** /zh/404/index.html becomes /zh/404.html, the name Cloudflare looks for. */
const lost = { name: "chinese-404", hooks: { "astro:build:done": ({ dir }) => { renameSync(new URL("zh/404/index.html", dir), new URL("zh/404.html", dir)); rmdirSync(new URL("zh/404/", dir)); } } };

export default defineConfig({
  integrations: [lost],
  site,
  output: "static",
  trailingSlash: "always",
  build: { format: "directory", inlineStylesheets: "never" },
  // HTML written into a term's text is left out: the text may come from anybody.
  markdown: { syntaxHighlight: false, processor: unified({ remarkRehype: { allowDangerousHtml: false } }) },
  devToolbar: { enabled: false },
  // Scripts stay in files: the page policy allows none inside the page.
  vite: { build: { assetsInlineLimit: 0 }, server: { fs: { allow: [".."] } } }
});
