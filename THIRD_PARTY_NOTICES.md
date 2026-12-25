# 第三方内容声明

准词的种子词条导入自下列开源项目。每个词条的每个字段都在 `provenance` 或 `src` 里记着来源；正文里并入的一段，前面有一行 `*From …*`，“More key points” 和 “Implementation checklist” 两节的来源另有不同时，记在 `provenance` 的 `text.more`、`text.checklist` 里。`sources.yaml` 里有每个来源导入时的版本。

**`terms/` 里凡是来自这些来源的文件都改动过**：截取、重组、翻译、补写，文件开头也有一行说明。改编部分随词条以 CC BY-SA 4.0 发布，同时保留原许可的要求。`terms/zh/` 里的中文长说明多数是对应词条英文正文的翻译，来源和许可相同；另有几篇是编辑写的。

每个来源的许可都在 2026 年 10 月到它的原始仓库或页面核实过。

## Semantic Anchors

- 来源：https://github.com/LLM-Coding/Semantic-Anchors
- 许可：Apache License 2.0（全文见本仓库 `LICENSE`，与本项目代码许可相同）
- 署名：Semantic Anchors 项目（LLM-Coding 社区）。上游 LICENSE 附录未填写版权人。
- 改动：从 `docs/anchors/*.adoc` 提取标题、别名、核心概念、相关条目和适用场景，转写为准词词条格式，并补写中文；它引用的别人的原话，30 个词以上的改成了概括；它对语言模型认不认得这个词的评语和测试记录没有收。

## UI/UX Pro Max

- 来源：https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
- 许可：MIT
- 改动：从 `styles.csv`、`landing.csv`、`motion.csv` 提取风格、页面模式和动效条目；原"实现清单"保留在词条正文中，评分用的要点改写为定义性质。

```
Copyright (c) 2024 Next Level Builder
```

## Java Design Patterns

- 来源：https://github.com/iluwatar/java-design-patterns
- 许可：MIT
- 改动：取各模式的意图、别名、适用场景和取舍，去掉 Java 代码；个别条目的说明仍以 Java 为背景。

```
Copyright (c) 2014-2024 Ilkka Seppälä
```

## Prompt Engineering Guide

- 来源：https://github.com/dair-ai/Prompt-Engineering-Guide
- 许可：MIT
- 改动：只取技巧页的文字叙述，不含图片。

```
Copyright (c) 2022 DAIR.AI
```

以上三个 MIT 来源适用同一份许可文本：

```
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Google Fonts Knowledge

- 来源：https://fonts.google.com/knowledge/glossary（`google/fonts` 仓库 `cc-by-sa/knowledge`）
- 许可：CC BY-SA 4.0，https://creativecommons.org/licenses/by-sa/4.0/
- 署名：Google Fonts
- 改动：取术语名、摘要和正文前几段；不含图片。

## Azure Architecture Center：Cloud design patterns

- 来源：https://learn.microsoft.com/azure/architecture/patterns/（`MicrosoftDocs/architecture-center`）
- 许可：CC BY 4.0，https://creativecommons.org/licenses/by/4.0/
- 署名：Microsoft
- 改动：只取模式本身的描述并改写，多数 Azure 产品名已去掉，少数留作例子；“适用”和“不适用”分列。本声明不授予任何微软商标的使用权。

## Cloud Native Glossary（CNCF）

- 来源：https://glossary.cncf.io/（`cncf/glossary`）
- 许可：CC BY 4.0，https://creativecommons.org/licenses/by/4.0/
- 署名：CNCF Glossary contributors
- 改动：取英文与简体中文版的定义和"解决的问题""如何帮助"两节。

## AI 草稿

来源标为 `ai-draft-…` 的文字由模型编写（哪个模型见 `sources.yaml`），没有另找资料逐条核对，随词条以 CC BY-SA 4.0 发布。有两种情况：

- 导入的词条：模型根据上面的来源，补写了中文的名称和释义、两种语言的要点、别名、易混词和给 AI 的话，以及一部分英文释义；有些正文也由模型改写或补充过。哪一处由哪个模型写，以词条里的标记为准。
- 2026 年 12 月补的 186 个界面、布局、动效与艺术风格词：没有导入来源，全文由模型编写。

---

© 2026 Ethan H.B. Zhou
