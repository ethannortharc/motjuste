# 准词 MotJuste

准确的设计和工程用词，直接看词条和画面：[motjuste.ethanhbzhou.com](https://motjuste.ethanhbzhou.com/zh/)

跟 AI 或设计师说“那种玻璃的感觉”，对方只能猜；说“液态玻璃”，就知道要的是边缘的折射和高光。准词收了九百多个设计和工程用词，几乎每个都配了正在运行的画面，每个都有一句可以直接给 AI 的话。风格、布局、组件、动效、艺术和字体类里有四百多个，样式代码可以直接拿走；讲代码和方法的词，画面是把意思画出来的图解。

[English](README.en.md)

## 仓库里有什么

| 目录 | 内容 |
| --- | --- |
| `terms/` | 词条，一个词一个 Markdown 文件；中文长说明在 `terms/zh/` |
| `demos/` | 画面，每份是一个独立的 HTML 文件，不依赖任何东西，双击就能看 |
| `examples/` | 代码类词的示例代码 |
| `site/` | 网站，Astro 静态站，加一个 Cloudflare Worker，把访问记录逐条转给 PostHog（记什么、不记什么见 [ADR-0020](docs/adr/0020-use-counted-by-posthog.md)；本机预览默认不记） |
| `tools/` | 生成和检查画面的程序 |
| `docs/adr/` | 做过的决定和理由，从改成只读网站的 [ADR-0018](docs/adr/0018-read-only-showcase.md) 算起 |

## 在本机打开

需要 Node 24 以上，不需要任何账号。

```sh
cd site
npm ci
npm run build
npm run serve        # http://127.0.0.1:4331/zh/
```

`npm run verify` 检查内容、类型、搜索命中率、构建、链接和计数，并在真实浏览器里操作页面（第一次要先 `npx playwright-core install chromium-headless-shell`）。它不逐个渲染画面，看一个画面用：

```sh
npm run demo -- ../demos/bento-grid.html
```

## 补充和修改

网站只能看，补词、改词、换画面都在这里提交，见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 许可

代码和画面按 [Apache-2.0](LICENSE)，词条文字按 CC BY-SA 4.0。部分词条改编自开放资料，来源和许可见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)，每个字段的出处写在词条文件里。

---

© 2026 Ethan H.B. Zhou
