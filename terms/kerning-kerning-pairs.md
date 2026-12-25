---
id: mj-29h4aa91
slug: kerning-kerning-pairs
name:
  zh: 字偶间距（字距微调）
  en: Kerning & kerning pairs
type: visual-style
domains:
  - design/typography
definition:
  zh: 单独调整两个相邻字形之间的间距
  en: Adjusting the space between two specific letters, such as A and V, often with per-pair values stored in the font.
checklist:
  - id: p1
    zh: 只针对两个相邻的特定字形，而不是整段文字
    en: Applies to two specific adjacent glyphs, not a whole block of text
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 保留字体内置的字偶间距（font-kerning 或 kern 特性），只手动调整有问题的字偶
    en: Kerning pairs built into the font are kept on (font-kerning or the kern feature), and only problem pairs are adjusted by hand
    src: ai-draft-claude-opus-5-5
  - id: p3
    zh: 不同于字距：后者对整段文字统一调整间距
    en: Differs from tracking, which spaces an entire piece of text uniformly
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 在显眼处手动调整，即大字号的标题文字，如 AV、To、LT 这类字偶
    en: Manual kerning is done where it shows, on large display text, for pairs such as AV, To or LT
    src: ai-draft-claude-opus-5-5
confusables:
  - term: tracking
    boundary:
      zh: 字距是对整段文字统一调整字符间距，CSS 里的 letter-spacing
      en: Tracking (letter spacing) applies uniform spacing across a whole piece of text, as CSS letter-spacing does.
    src: ai-draft-claude-sonnet-5-5
  - term: spacing
    boundary:
      zh: 字距与间距设置是字体设计时设定每个字形左右的基础空白，不是两字形之间的配对调整
      en: Glyph spacing sets the base horizontal space around each glyph in type design, not a pair-specific adjustment.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 两个字母间距调整
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字母对间距
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字偶距
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: AV 之间太松怎么调
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: spacing between two letters
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: adjusting letter pairs
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: kern pairs
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply kerning: adjust the space between specific pairs of glyphs, such as A and V, rather than the whole text. Use the font''s built-in kerning pairs and do not confuse this with tracking.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用字偶间距（Kerning）：只调整特定字形对（如 A 与 V）之间的间距，而不是整段文字；使用字体内置的字偶信息，并且不要与字距（tracking）混淆。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - glyph
    - type-designer
    - font
    - typographer
    - tracking
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.en: ai-draft-claude-opus-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:kerning_kerning_pairs
---

Kerning is the manual adjustment of the spacing between two specific glyphs. A kerning pair is the same adjustment, but determined by the type designer—with the instructions embedded directly within in a font file.

Novice typographers mistakenly talk about kerning when they actually mean tracking (or “letter-spacing” in CSS). Kerning is all about the customized spacing between two particular glyphs, whereas tracking is the spacing between glyphs applied to an entire piece of text.

Kerning was originally only applied in pairs, but most modern fonts use class kerning. Letters with related shapes form a class so they can be kerned as a group, resulting in much more kerning with much less data stored in the font. For example, instead of just kerning V to A, V and W might be in one class, and A and all its accented variants in another class.
