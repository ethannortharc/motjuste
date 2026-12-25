---
id: mj-hpe7sgh8
slug: spacing
name:
  zh: 字距与间距设置（Spacing）
  en: Glyph spacing
type: visual-style
domains:
  - design/typography
definition:
  zh: 设定每个字形左右两侧留白的工作
  en: In type design, the act of setting the horizontal space around each glyph.
checklist:
  - id: p1
    zh: 为每个字形单独设定左右两侧的水平留白
    en: Horizontal space is set around each individual glyph
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 整套字体的间距在视觉上保持一致
    en: Spacing looks visually consistent across the font
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 间距对目标字号而言不过松也不过紧
    en: Spacing is not too loose or too tight for the intended text size
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 针对特定字对的调整（字偶距数据）与基础间距分开处理
    en: Pair-specific rules (kerning data) are treated separately from base spacing
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: kerning-kerning-pairs
    boundary:
      zh: 字偶距只针对特定的两个字形用规则调整间距，而非设置每个字形的基础留白
      en: Kerning adjusts the space between specific pairs of glyphs by rule, rather than setting the base space around every glyph
    src: ai-draft-claude-sonnet-5-5
  - term: tracking
    boundary:
      zh: 字距调整是对整段文字统一加减字形间距
      en: Tracking (letter spacing) applies one uniform spacing adjustment across a whole block of text
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 字与字之间的留白
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字形间距
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体留白设置
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字怎么排不挤不松
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: space around letters
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: letter spacing in type design
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: glyph sidebearings
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Spacing
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: 'Use well-set spacing: the horizontal space around each glyph should be visually consistent and neither too loose nor too tight for the intended text size. Keep kerning pairs, tracking and leading as separate adjustments.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用良好的字形间距（Spacing）：每个字形两侧的水平留白应视觉一致，针对目标字号不过松也不过紧。字偶距、字距调整和行距应作为独立调整处理。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - glyph
    - kerning-kerning-pairs
    - line-height-leading
    - tracking
tasks:
  - id: visual-style/type-handbook
    prompt: 'Write a section (about 200 words) of the typography handbook of a product design team, with one concrete example and one practical rule. Topic: {{term}}. Reply with the section only.'
    output: text
    zh: 给产品设计团队的排版手册写一节（约 200 词），带一个具体例子和一条实用规则，主题：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:spacing
---

In type design, spacing refers to the act of setting the horizontal space around each glyph. This is different from kerning, where the type designer adds specific rules (known as kerning data) to determine the space between two or more specific glyphs. However, the reference to a “well-spaced font” generally means the spacing is both visually consistent and appropriate (i.e., is not too loose or too tight) for the typical size the font is expected to be used at.

When *setting* type, spacing can also refer to the act of making any typographic adjustment that affects space, such as leading (the vertical space between two lines of type), tracking (the overall horizontal spacing between glyphs in a block of text), or kerning (the specific horizontal spacing between two or more glyphs).
