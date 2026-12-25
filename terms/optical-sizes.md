---
id: mj-6b2n85s0
slug: optical-sizes
name:
  zh: 光学尺寸
  en: Optical sizes
type: visual-style
domains:
  - design/typography
definition:
  zh: 针对不同字号优化设计的同一字体版本
  en: Different versions of a typeface optimized for use at specific sizes or size ranges.
checklist:
  - id: p1
    zh: 同一字体有针对不同字号范围的多个版本
    en: Multiple versions of one typeface exist for different size ranges
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 小字号（正文）与大字号（展示）的设计不同
    en: Small (body) sizes are drawn differently from large (display) sizes
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 版本为独立字体文件，或可变字体中光学尺寸轴上的取值
    en: Versions are separate font files or values on an optical size axis in a variable font
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: variable-fonts
    boundary:
      zh: 可变字体是承载多种变体的格式，光学尺寸只是其中一个可选轴
      en: Variable fonts are a format holding many variations; optical size is just one possible axis
    src: ai-draft-claude-sonnet-5-5
  - term: display
    boundary:
      zh: 展示字体只是光学尺寸中面向大字号的那一类
      en: Display typeface is just the large-size end of optical sizes
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 按字号优化的字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 正文与标题字体版本
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字号适配字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 大小字号不同设计
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: font versions for small and large sizes
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: text vs display cut
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a typeface with optical sizes (optical sizes): the body version at small sizes and the display version at large sizes, via separate files or the variable font opsz axis.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用带光学尺寸（optical sizes）的字体：小字号用正文版本，大字号用展示版本，可用独立字体文件或可变字体的 opsz 轴。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - typeface
    - body
    - contrast
    - x-height
    - display
    - font
    - variable-fonts
tasks:
  - id: visual-style/magazine
    prompt: 'Write the HTML and CSS for a magazine article page with a very large headline, body text and small captions. You may load fonts from Google Fonts. Typography: {{term}}. Reply with the code only.'
    output: code
    zh: 写有超大标题、正文和小号图注的杂志文章页的 HTML 和 CSS，可以用 Google Fonts，排版：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:optical_sizes
---

Optical sizes are different versions of a typeface optimized for use at specific sizes or size ranges.

Small (or body) optical sizes tend to have less stroke contrast, more open spacing and taller x-heights than their large (or display) counterparts. Different optical sizes can be split into separate font files or be assigned to the optical size axis within a variable font.
