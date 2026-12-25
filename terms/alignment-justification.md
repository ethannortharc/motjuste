---
id: mj-tajh0xjj
slug: alignment-justification
name:
  zh: 对齐与两端对齐
  en: Alignment & justification
type: visual-style
domains:
  - design/typography
definition:
  zh: 文字段落沿左、右、居中或两端排齐的方式
  en: 'How the lines of a paragraph line up: flush with the left or right edge, centred, or spread to fill the line.'
checklist:
  - id: p1
    zh: 左对齐时每行从同一横向位置开始
    en: Left-aligned text starts every line at the same point on the X axis
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 右对齐时文字沿右边缘对齐
    en: Right-aligned text lines up on the right edge
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 居中对齐时文字沿段落中线对齐
    en: Center-aligned text lines up on the paragraph's center
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 两端对齐时文字同时对齐左右边缘
    en: Justified text aligns to both left and right edges
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 两端对齐需避免大空隙和“河流”，如借助断字
    en: Justified text avoids wide gaps and rivers, e.g. via hyphenation
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: hyphenation
    boundary:
      zh: 连字符断词是用连字符断词换行，是缓解两端对齐空隙的手段，不是对齐方式
      en: Hyphenation breaks words across lines with hyphens; it is a remedy for justification gaps, not an alignment mode.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 文字对齐
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 左对齐右对齐居中
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 两端对齐
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 段落对齐方式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: text alignment
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: justified text
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: left right center text
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Set body text with left alignment, or use justified alignment (both edges flush) only with hyphenation enabled to avoid wide word gaps and rivers.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 正文使用左对齐（alignment）；仅在启用断字时使用两端对齐（justification，左右边缘齐平），以避免词间空隙过大和“河流”。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - text
    - type
    - hyphenation
    - widows-orphans
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.en: ai-draft-claude-opus-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:alignment_justification
---

In paragraphs of (western) text, alignment refers to the invisible vertical line(s) implied by a block of type, which aids readability. When type is left-aligned, each new line begins from the same point on the X axis.

If the text is right-aligned, the invisible vertical line sits to the right-hand side of the paragraph; if the text is center-aligned, the line sits in the center of the paragraph. It’s possible to have the text aligned to both left *and* right; this is known as justified text.

Because justification adds space between words, it often creates unsightly gaps and rivers in the text. This can be avoided with the liberal use of hyphenation to avoid word spaces that are too wide or too long.
