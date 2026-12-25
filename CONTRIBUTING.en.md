# Contributing

*[中文](CONTRIBUTING.md)*

The site is read-only; everything on it lives in this repository.

- **Correct a word:** edit `terms/<slug>.md`. Keep both languages, each on its own: no Chinese in the English fields; only people's names and code stand as they are written. The body of the file is English; a longer Chinese text goes into `terms/zh/<slug>.md`. Key points must be things one can check in a picture. Cite adapted text by a source id from `sources.yaml` with a licence compatible with CC BY-SA 4.0. For words of your own use `community`, which the page shows as “MotJuste contributors”; to have your name there, add an entry like that one, with an id of your own, to `sources.yaml`. Key points, aliases, lookalikes and snippets carry their own `src`; names and definitions are named under `provenance` (`definition.en: community`), and `'*'` there covers whatever is not named. A text rewritten as a whole is named as `text`, the sections “More key points” and “Implementation checklist” as `text.more` and `text.checklist` when their source differs. A passage from another work gets the line `*From [name](address) (licence)*` above it, exactly as `sources.yaml` has the three. A Chinese text that translates the English one has the same source. Quote other people in a sentence or two at most, with their name: 30 words in one quotation, 40 in one paragraph. Tell the rest in your own words. Examples and prompts of your own are no quotations: put them in backticks.
- **Add a word:** copy a term of the same kind to `terms/<slug>.md`, make its `slug` the file name, and give it a new `id` (`mj-` and any 8 lower-case letters or digits that are not taken). Use the established name, and pick `domains` from `site/src/lib/groups.ts`. (A dozen landing pages marked `coined: true` keep a descriptive name from their source; no more of those.)
- **Offer a demo:** one self-contained `demos/<slug>.html` in the format shown below, with your name in `<meta name="author" content="…">` (without it the page says that Claude Opus 5.6 wrote it): HTML, CSS and inline SVG only, invented names, fits 1280x800, re-arranges at 390 px without sideways scrolling. Art and graphic words are a fixed 1280x800 board instead. The `core` style and the `use` fragment must work on their own. Words for ideas (`type: code-pattern`, `methodology`, `protocol` or `writing`) have neither: only a `<style id="scene">`. Copies drawn by `<use>` do not see what surrounds their original, so give the shapes inside a class of their own. Do not keep things moving under an SVG filter: Safari cannot keep up. Some thirty demos have a small picture that Safari shows in lists (`site/public/still/`): after changing one of those, run `node tools/stills.cjs`.
- **Check:** in `site/`, once `npm ci && npx playwright-core install chromium-headless-shell` (Node 24 or later), then `npm run demo -- ../demos/bento-grid.html` (with your file) and `npm run verify`.
- Text is under CC BY-SA 4.0, code and demos under Apache-2.0. Sign off your commits (`git commit -s`).
- Report a security problem privately, from the Security page of this repository, not in a public issue.

The format of a demo:

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>an invented title</title>
<style id="core">   /* the style to reuse: class names begin with the slug, values worth changing are variables */ </style>
<style id="scene">  /* what only this demo needs */ </style>
</head>
<body>
  … <!-- use:start --> the smallest markup <!-- use:end --> …
</body>
</html>
```

---

© 2026 Ethan H.B. Zhou
