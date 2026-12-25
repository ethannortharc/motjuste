# 参与贡献

*[In English](CONTRIBUTING.en.md)*

网站是只读的，内容全在这个仓库里。改一个词、加一个词、换一个更好的画面，都是改文件、提 PR；合并后网站会更新。

## 改一个词

打开网站上那个词的页面，点最下面的“在 GitHub 上修改这个词”，或者直接找到 `terms/<词>.md`，点铅笔图标改。

- 中文和英文都要有，而且各说各的：英文字段里不夹中文，中文说明里提到别的词用它的中文名。网站的英文页不出现中文；中文页的说明都是中文，只有词的英文名、画面、代码、来源和外文作品的标题保留原文。人名在两边都照本人的写法。
- 正文（文件开头那段 YAML 之后的部分）写英文，中文的长说明写在 `terms/zh/<词>.md`，没有就不显示。
- 要点写看得见的特征，能拿着一张图逐条核对；不写“好看”“优雅”这种没法核对的话。
- 从别处改写来的内容要写来源，填 `sources.yaml` 里登记过的 id，许可要能和 CC BY-SA 4.0 兼容。没有许可的来源不能收。自己写的填 `community`，词条页会写“准词的贡献者”；想写自己的名字，就在 `sources.yaml` 里照 `community` 那一条登记一个自己的 id。写在哪里：

  ```yaml
  checklist:
    - id: p1
      zh: …
      en: …
      src: community             # 要点、别名、易混词、给 AI 的话：写在这一条里
  provenance:
    '*': java-design-patterns    # 没有另外写明的，都算这个来源
    definition.zh: community     # 名称和释义：写在这里
    text: community              # 正文整段重写过才写这一行
  ```

  同一处有两个来源时，条目自己的 `src` 优先，然后是 `provenance` 里点名的字段，最后是 `*`。正文里并入另一个来源的一段，在那段前面写一行 `*From [名称](网址) (许可)*`。“More key points” 和 “Implementation checklist” 两节如果另有来源，写在 `provenance` 的 `text.more` 和 `text.checklist` 里。`terms/zh/` 里的长说明如果译自英文正文，来源也相同；并入别处的一段，同样在前面写那一行。
- 引用别人的原话最多一两句，写明是谁说的：一处不超过 30 个词，同一段里几处加起来不超过 40 个，两个汉字算一个词。再长就用自己的话概括。自己写的示例和提示语不算引用，放进反引号里。

## 加一个词

1. 复制一个同类的词条文件，改成 `terms/<新词>.md`，里面的 `slug` 改成和文件名一样，`id` 换一个新的：`mj-` 加 8 位小写字母或数字，自己随便写，不重复就行。
2. 名字用业内通行的叫法，不收自己起的名字。已有十来个落地页的词标着 `coined: true`，是从来源里沿用的描述性叫法，不再新增。
3. `domains` 决定它在网站上排在哪一类，可选的值在 `site/src/lib/groups.ts`。
4. 画面 `demos/<新词>.html` 最好一起交；没有也可以先提词条。

## 做一个画面

一份独立的 HTML 文件，格式是这样：

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>编一个标题</title>
<style id="core">   /* 可以复用的样式，类名以这个词的 slug 开头，想让人改的值写成变量 */ </style>
<style id="scene">  /* 只有这个演示需要的样式 */ </style>
</head>
<body>
  … <!-- use:start --> 最小用法 <!-- use:end --> …
</body>
</html>
```

- 只用 HTML、CSS 和内嵌 SVG。不能有脚本、外部地址、网络字体、位图。
- `core` 加上 `use` 之间的那一段，单独拿出来也要好看。
- 用 `<use>` 画的副本看不到原件外面的元素：里面的形状自己带类名或 id，不要写 `.a .b` 这样的选择器；原件从外层得到的填色，也要写在 `<use>` 上。
- 盖着 SVG 滤镜的东西不要一直动，Safari 每帧都要重算，会卡。实在要动，在 `@supports (font:-apple-system-body)` 里让它停下。
- 有三十来个画面 Safari 画得慢，它在列表里看到的是一张小图（`site/public/still/`）。改了这样的画面，跑一次 `node tools/stills.cjs` 重画；`verify` 会提醒。
- 1280×800 一屏放得下，390 宽不横向滚动，文字不小于 12 px、不重叠。艺术和平面类的词是固定 1280×800 的一张画，不用管手机宽度。
- 品牌、人名、文案都用编的，不模仿在世艺术家的作品。
- 在 `<head>` 里加一行 `<meta name="author" content="你的名字">`，词条页会写上是谁做的。没有这一行的，网站会写成由 Claude Opus 5.6 编写。
- 表达想法的词（`type` 是 `code-pattern`、`methodology`、`protocol` 或 `writing`）不能有 `core` 和 `use`，只要一个 `<style id="scene">`；代码类的词可以另交一段 `examples/<词>.<扩展名>`，大约 12 到 40 行（检查允许 8 到 60）。

检查：

```sh
cd site && npm ci && npx playwright-core install chromium-headless-shell
npm run demo -- ../demos/bento-grid.html  # 换成你的文件：在真实浏览器里检查这个画面，加 --shot 目录 会存下截图
npm run verify                            # 内容、类型、搜索、构建、链接、计数和页面操作；不逐个渲染画面
```

提 PR 后，CI 会跑 `verify`，再把你改到的画面（包括改了词条的）逐个渲染一遍。

## 许可和签署

词条文字按 CC BY-SA 4.0，代码和画面按 Apache-2.0。每个提交加 `git commit -s`，表示你按 [Developer Certificate of Origin](https://developercertificate.org/) 确认有权贡献这些内容。

发现安全问题请用仓库 Security 页的私密报告，不要开公开 issue。

---

© 2026 Ethan H.B. Zhou
