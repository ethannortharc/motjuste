# MotJuste

The exact words for design and engineering, with live pictures: [motjuste.ethanhbzhou.com](https://motjuste.ethanhbzhou.com/)

Ask an AI or a designer for “that glassy feeling” and they have to guess; ask for “liquid glass” and it is clear that light should bend and shine at the edges. MotJuste holds more than nine hundred words for design and engineering. Nearly every one has a live picture, and every one has a sentence to give an AI. More than four hundred of them, for styles, layouts, components, motion, art and type, come with code to take away; for words about code and method the picture is a drawing of the idea.

[中文说明](README.md)

## What is in here

| Folder | Contents |
| --- | --- |
| `terms/` | The words, one Markdown file each; longer Chinese texts are in `terms/zh/` |
| `demos/` | The pictures, each a single HTML file with no dependencies: open one and look |
| `examples/` | Example code for words about code |
| `site/` | The website: static, built with Astro, plus a small Cloudflare Worker that passes each visit on to PostHog, one event at a time (what is sent and what is not: the About page, and [ADR-0020](docs/adr/0020-use-counted-by-posthog.md) in Chinese). A preview on your machine sends nothing; only with `npm run serve -- --count` does it pass visits on to the PostHog project named in `site/wrangler.jsonc` |
| `tools/` | Programs that make and check the pictures |
| `docs/adr/` | Decisions and their reasons, from the one that made this a read-only site (in Chinese) |

## Run it

You need Node 24 or later and no account anywhere.

```sh
cd site
npm ci
npm run build
npm run serve        # http://127.0.0.1:4331/
```

`npm run verify` checks content, types, search, build, links and counting, and uses the pages in a real browser; the first time, install one with `npx playwright-core install chromium-headless-shell`. It does not render every picture. To look at one:

```sh
npm run demo -- ../demos/bento-grid.html
```

## Add or correct a word

The site is for reading. New words, corrections and better pictures are sent in here: see [CONTRIBUTING.en.md](CONTRIBUTING.en.md).

## Licence

Code and pictures: [Apache-2.0](LICENSE). The texts: CC BY-SA 4.0. Some are adapted from open collections; [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) names them, and each file says where its parts come from.

---

© 2026 Ethan H.B. Zhou
