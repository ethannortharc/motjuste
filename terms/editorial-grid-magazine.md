---
id: mj-g64ac2vx
slug: editorial-grid-magazine
name:
  zh: 杂志编辑式网格
  en: Editorial grid
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 仿印刷杂志的不对称栏格排版风格
  en: An editorial layout style inspired by print magazines, using asymmetric grids, editorial typography, pull quotes and drop caps.
checklist:
  - id: p1
    zh: 采用类似印刷品的非对称多栏网格，栏宽不一
    en: Asymmetric multi-column grid with varied column widths, like print
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 字体层级鲜明，常用衬线标题并有独立署名
    en: Strong typographic hierarchy, often serif headlines with a distinct byline
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 引语以更大或强调的字体单独突出
    en: Pull quotes set apart in larger or accented type
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 文章或章节以首字下沉开头
    en: Drop caps open articles or sections
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 大幅主导性图片与文字块穿插排布
    en: Large, dominant imagery interleaved with text blocks
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: bento-grid
    boundary:
      zh: 便当网格是大小不一的卡片拼成规整网格，而非杂志式不对称文字排版
      en: Bento grid is a tidy grid of different-sized cards, not asymmetric magazine-style text layout
    src: ai-draft-claude-sonnet-5-5
  - term: swiss-modernism-2-0
    boundary:
      zh: 瑞士现代主义 2.0 是另一种基于网格的风格，不以杂志式不对称与首字下沉为特征
      en: Swiss Modernism 2.0 is a different grid-based style, not defined by asymmetric magazine layout and drop caps
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 杂志版式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 报刊排版风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 杂志风网页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 印刷风排版
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: magazine layout
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: print-style editorial layout
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Editorial Grid / Magazine
    lang: en
    src: ui-ux-pro-max
snippets:
  - text: 'Design an editorial magazine layout. Use: asymmetric grid, pull quotes, drop caps, multi-column text, large imagery, bylines, section dividers, print-inspired typography, article hierarchy, white space balance.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 使用杂志编辑式网格（Editorial Grid / Magazine）：不对称网格、编辑感排版、有样式的引文摘录、首字下沉、大而有冲击力的图片，并在移动端良好重排。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:styles/editorial-grid-magazine
---

Keywords: Magazine layout, asymmetric grid, editorial typography, pull quotes, drop caps, column layout, print-inspired

### Effects & animation

Smooth scroll, reveal on scroll, parallax images, text animations, page-flip transitions

### Colors

High contrast: Black #000000, White #FFFFFF, accent brand color
Muted supporting, pull quote highlights, byline colors, section dividers

### Best for

News sites, blogs, magazines, editorial content, long-form articles, journalism, publishing

### Do not use for

Dashboards, apps, e-commerce catalogs, real-time data, short-form content

### Era / origin

2020s Editorial Digital

### CSS

`display: grid with named areas, column-count for text, ::first-letter for drop caps, blockquote styling, figure/figcaption, gap variations, font: serif for body, variable widths`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Grid asymmetric
- Typography editorial
- Pull quotes styled
- Drop caps present
- Images large/impactful
- Mobile reflows well
