---
id: mj-4zsvjb0h
slug: rag
name:
  zh: 参差边缘
  en: Rag (ragged edge)
type: visual-style
domains:
  - design/typography
definition:
  zh: 未两端对齐的文本块那一侧不整齐的边缘
  en: The irregular edge of an unjustified text block.
checklist:
  - id: p1
    zh: 出现在文本块未对齐的一侧或两侧
    en: Appears on the unjustified edge(s) of a text block
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 各行长度不一，边缘高低不齐
    en: Line lengths vary, producing an uneven edge
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 左对齐文本右侧参差，右对齐文本左侧参差
    en: Left-aligned text has a ragged right edge; right-aligned has a ragged left
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 居中文本两侧都有参差边缘
    en: Centered text has a rag on both sides
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 两端对齐的文本没有参差边缘
    en: Fully justified text has no rag
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: alignment-justification
    boundary:
      zh: 对齐与两端对齐是设定文本边界的方式，参差边缘是未对齐一侧的结果
      en: Alignment & justification sets how text lines up; the rag is the uneven edge left on the unaligned side.
    src: ai-draft-claude-sonnet-5-5
  - term: retrieval-augmented-generation-rag
    boundary:
      zh: 检索增强生成是让模型先查资料再回答，英文缩写恰好也是 RAG，与排版无关
      en: Retrieval Augmented Generation lets a model look things up before it answers; only the letters are the same.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: ragged right
    lang: en
    src: google-fonts-knowledge
  - text: 文字参差边
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 段落不齐的那一边
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 行尾不整齐
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 锯齿状文本边缘
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: ragged edge of text
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: uneven line endings
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Set the text left-aligned with a ragged right edge (rag), letting line lengths vary naturally without justification. Avoid overly uneven line endings.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 文本采用左对齐并保留右侧参差边缘（Rag），行长自然变化，不做两端对齐，同时避免行尾过于凹凸不齐。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - alignment-justification
    - text
    - type
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:rag
---

The rag refers to the irregular edge of an unjustified text block. “Ragged right” is another term for left-justified text, and “ragged left” means right-justified.

Center-aligned type has two rags: both left and right. Fully justified text has no rag, since glyphs touch both the right and left sides of the text block.
