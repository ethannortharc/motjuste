---
id: mj-ftb8rmyc
slug: body
name:
  zh: 正文
  en: Body text
type: visual-style
domains:
  - design/typography
definition:
  zh: 内容的主体文字，或偏重易读的正文字号版本
  en: Either the main text in a piece of content, or the “body” optical size (which serves as the opposite of “display”).
checklist:
  - id: p1
    zh: 是内容的主体文字，不是标题或装饰
    en: It is the main text of the content, not headlines or decoration
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 以易读为重点排版
    en: Set for legibility
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 笔画粗细对比较低
    en: Low stroke contrast
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: x高度较高
    en: High x-height
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 字号大约在8到18点或像素
    en: Font size of roughly 8 to 18 points/pixels
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: display
    boundary:
      zh: 展示字体是用于大字号标题的光学尺寸，强调风格而非小字易读
      en: Display typeface is the optical size for large headlines, favoring style over small-size legibility.
    src: ai-draft-claude-sonnet-5-5
  - term: text
    boundary:
      zh: 排版文字泛指被排印的内容本身，不特指主体段落或光学尺寸
      en: Typeset text means the content being set in type, not specifically the main body or an optical size.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 正文字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 正文文字
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 主体文本
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 小字号文字
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: main text size
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Body
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: 'Set the body text for legibility: low stroke contrast, a high x-height, and a size of roughly 8 to 18 points/pixels. Keep display styling for headlines.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 正文（body）以易读为先：笔画对比低、x高度高、字号约8到18点或像素；展示性样式只留给标题。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - text
    - optical-sizes
    - display
    - legibility
    - stroke
    - contrast
    - x-height
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:body
---

Body refers to either the main text in a piece of content—i.e., a “body of work”—or the “body” optical size (which serves as the opposite of “display”).

Whether text is set in an actual “body” optical size or not (as optical sizes are not present in the vast majority of fonts), the body is usually the portion of the overall content that requires traits often found in that optical size: a focus on legibility, a low stroke contrast, a high x-height, and a font size of around 8 to 18 points/pixels.
