---
id: mj-3kyxypz7
slug: swiss-modernism-2-0
name:
  zh: 瑞士现代主义 2.0
  en: Swiss Modernism 2.0
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 严格网格、数学化间距的现代瑞士国际主义风格
  en: A modern revival of 1950s Swiss design using a strict 12-column grid, mathematical spacing, clear type hierarchy and a single accent color.
checklist:
  - id: p1
    zh: 内容对齐到可见的模块化栅格
    en: Content aligns to a visible modular column grid
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 间距遵循一致的比例关系
    en: Spacing follows consistent proportional ratios
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 层级由无衬线字体的字号与字重建立，常为非对称布局
    en: Hierarchy comes from type size and weight in a clean sans-serif, often asymmetric
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 配色为黑白灰加单一强调色
    en: Palette is black, white and grays plus one accent color
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 无装饰、渐变或花哨效果
    en: No ornaments, gradients or decorative effects
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: minimalism-and-swiss-style
    boundary:
      zh: 瑞士风格极简主义是更宽泛的简洁风格，不强制 12 列网格和单一强调色
      en: Swiss-style minimalism is a broader clean style that does not require a strict 12-column grid or a single accent.
    src: ai-draft-claude-sonnet-5-5
  - term: bold-typography-mobile-poster
    boundary:
      zh: 粗体排版以超大标题的海报感为主，而非严谨的网格秩序
      en: Bold Typography centers on oversized poster-like headlines rather than strict grid order.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Swiss Modernism
    lang: en
    src: ui-ux-pro-max
  - text: 瑞士风格网格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 国际主义风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Helvetica 网格风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 黑白加一个强调色
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Swiss grid style
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: International Typographic Style
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Helvetica grid design
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design with Swiss Modernism 2.0. Use: strict grid system (12 columns), Helvetica/Inter fonts, mathematical spacing, asymmetric balance, high contrast, minimal decoration, clean hierarchy, single accent color.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 采用瑞士现代主义 2.0（Swiss Modernism 2.0）：严格 12 列网格、数学化间距、清晰字体层级、仅一种强调色、无装饰，并确保高对比度。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  broader:
    - minimalism-and-swiss-style
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:styles/swiss-modernism-2-0
---

Keywords: Grid system, Helvetica, modular, asymmetric, international style, rational, clean, mathematical spacing

### Effects & animation

display: grid, grid-template-columns: repeat(12 1fr), gap: 1rem, mathematical ratios, clear hierarchy

### Colors

#000000, #FFFFFF, #F5F5F5, single vibrant accent only
Minimal secondary, accent for emphasis only, no gradients

### Best for

Corporate sites, architecture, editorial, SaaS, museums, professional services, documentation

### Do not use for

Playful brands, children's sites, entertainment, gaming, emotional storytelling

### Era / origin

1950s Swiss + 2020s

### CSS

`display: grid, grid-template-columns: repeat(12, 1fr), gap: 1rem (8px base unit), font-family: Inter/Helvetica, font-weight: 400-700, color: #000/#FFF, single accent`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- 12-column grid strict
- Spacing mathematical
- Typography hierarchy clear
- Single accent only
- No decorations
- High contrast verified
