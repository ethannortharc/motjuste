---
id: mj-gg55f10d
slug: display
name:
  zh: 展示字体（Display）
  en: Display typeface
type: visual-style
domains:
  - design/typography
definition:
  zh: 专为大字号设计的字体样式或光学尺寸
  en: When referring to optical sizing, “display” is a counterpart to “body,” representing stylistic differences that make the variant more suitable to being set at large sizes.
checklist:
  - id: p1
    zh: 用于大字号
    en: Intended for use at large sizes
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 正文和小字搭配正文字体，或该字体的正文光学尺寸
    en: Paired with a text face, or the font's text optical size, for body copy and small type
    src: ai-draft-claude-opus-5-5
  - id: p3
    zh: 通常笔画对比更强、间距更紧
    en: Often has greater stroke contrast and tighter spacing
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 不用于小于标题的字号，小字号下其细节会失真
    en: Not used below headline sizes, where its fine details break down
    src: ai-draft-claude-opus-5-5
confusables:
  - term: body
    boundary:
      zh: 这里的正文体是为小字号阅读设计的版本，与大字号用的展示字体相对
      en: Body text is the variant for running text at small sizes, the counterpart to Display typeface.
    src: ai-draft-claude-sonnet-5-5
  - term: optical-sizes
    boundary:
      zh: 光学尺寸是整套按尺寸优化的体系，展示字体只是其中面向大字号的一档
      en: Optical sizes is the whole system of size-tuned versions; Display typeface is just the large-size one.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 标题字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 大字号字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 海报字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 装饰标题体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: headline font
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: large-size typeface
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: title font
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Display
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: 'Use a Display typeface or optical size for large text such as headlines: higher stroke contrast and tighter spacing than the Body variant.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 大字号文字（如标题）使用展示字体（Display）或展示光学尺寸：相比正文（Body）版本，笔画对比更强、间距更紧。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - optical-sizes
    - body
    - stroke
    - contrast
    - tracking
    - typeface
    - classification
    - font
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
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:display
---

“Display” means type intended for large sizes. When referring to optical sizing, Display is a counterpart to Body and represents stylistic differences that make a Display variant more suitable to being set at large sizes, such as greater stroke contrast and tighter spacing.

Display can also be used as a catch-all term for a loose grouping of decorative typefaces, which can be a useful genre classification when choosing fonts from a large library. These are faces that are only ever intended for large sizes, usually due to genre, decoration, or fine detail.
