---
id: mj-agxqgbxz
slug: geometric
name:
  zh: 几何体（几何无衬线字体）
  en: Geometric sans-serif
type: visual-style
domains:
  - design/typography
definition:
  zh: 用圆、三角和直线构成字形的无衬线字体风格
  en: A genre classification of typefaces—almost always sans serifs—so called because of their geometric construction.
checklist:
  - id: p1
    zh: 字体几乎都是无衬线体
    en: Typeface is almost always a sans serif
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 字形由圆形、三角形和直线构成
    en: Letterforms are built from circles, triangles and straight lines
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 各字母中反复出现相似的形状
    en: Repeating, similar shapes appear across the letters
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 仍保留视觉修正，如过冲和略细的横画
    en: Still has optical corrections such as overshoots and slightly thinner horizontals
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: sans-serif
    boundary:
      zh: 无衬线体泛指所有无衬线字体，几何体只是其中一种以几何形构成的类别
      en: Sans serif covers every typeface without serifs; Geometric sans-serif is just one subtype built from geometric shapes.
    src: ai-draft-claude-sonnet-5-5
  - term: bauhaus
    boundary:
      zh: 包豪斯风格网页设计是使用原色块、硬阴影的视觉风格，不是字体分类
      en: Bauhaus-inspired web design is a visual style with primary color blocks and hard shadows, not a typeface classification.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 几何感无衬线字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 圆圆的无衬线字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 正圆字母的字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 几何风字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: circle-based sans serif font
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: geometric sans serif
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Geometric
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: Use a Geometric sans serif typeface (e.g. DM Sans, Poppins, Raleway), with letterforms built from circles and straight lines. Avoid it for long body text, since repeated similar shapes can hurt readability.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用几何体（Geometric）无衬线字体，如 DM Sans、Poppins、Raleway，字形由圆形和直线构成。避免用于大段正文，因为重复的相似形状会影响可读性。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - classification
    - typeface
    - sans-serif
    - letterform
tasks:
  - id: visual-style/typeface-choice
    prompt: 'Choose the typefaces for the website of an architecture studio, and write the CSS font stacks and type scale, with a short comment on why you chose them. Typeface choice: {{term}}. Reply with the code only.'
    output: code
    zh: 给一家建筑事务所的网站选字体，写出 CSS 字体栈和字号阶梯，并简短注释理由，字体选择：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:geometric
---

“Geometric” is a genre (and sometimes historical) classification of typefaces—almost always sans serifs—so called because of their geometric construction: the circles, triangles, and straight lines that form the core shapes of their letterforms.

Examples of Geometric typefaces include DM Sans, Poppins, and Raleway. The repeating, similar shapes within these typefaces can hinder readability, making them less ideal for body text.

It should be noted that even typical Geometric typefaces are not entirely geometric in construction: For us to perceive something as perfectly geometric, it’s necessary for the type designer to apply optical corrections. Overshoots, ovals instead of perfect circles, horizontals at 90% thickness of the verticals, crossbars above the midpoint, etc., are all still present in geometric faces.
