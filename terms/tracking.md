---
id: mj-2fy9z7e4
slug: tracking
name:
  zh: 字距
  en: Tracking (letter spacing)
type: visual-style
domains:
  - design/typography
definition:
  zh: 整段文字里所有字符之间统一调整的间距
  en: The spacing between glyphs applied to an entire piece of text.
checklist:
  - id: p1
    zh: 间距统一作用于整段文字
    en: Spacing applies uniformly across a whole piece of text
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 调整所有字符间距，而非特定字符对
    en: Adjusts space between all glyphs, not specific pairs
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 在 CSS 中用 letter-spacing 设置
    en: Set in CSS with letter-spacing
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 全大写文字常用较宽的正字距
    en: Open (positive) tracking is common for all-caps text
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 负字距仅用于大号展示字
    en: Negative tracking is used only at large display sizes
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: kerning-kerning-pairs
    boundary:
      zh: 字偶间距只调整两个特定字符之间的间距，而非整段文字
      en: Kerning adjusts spacing between two specific glyphs only, not across a whole piece of text
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: letter-spacing
    lang: en
    src: google-fonts-knowledge
  - text: 字母间距
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 文字间距
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字符间距
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字间距调整
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: space between letters
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Tracking
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: Set tracking (CSS letter-spacing) uniformly across the text. Use slightly open tracking for all-caps text, and avoid negative tracking except at large display sizes.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 统一设置字距（Tracking，CSS 的 letter-spacing）：全大写文字使用略宽的字距，除非是大号展示字，否则避免负字距。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - glyph
    - text
    - readability
    - all-caps
    - display
    - kerning-kerning-pairs
    - type-designer
    - ligature
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:tracking_letter_spacing
---

Tracking is the spacing between glyphs applied to an entire piece of text. In CSS, this is called letter-spacing.

Providing more open tracking—i.e., more space between the letters—usually helps with the readability of all-caps text. Negative tracking—i.e., a value less than “0”—is usually not encouraged unless the type is being set at very large (i.e., display) sizes.

Many novice typographers mistakenly talk about kerning when they actually mean tracking. Kerning is the customised spacing between two particular glyphs, whether that’s kerning pairs in the font itself (defined by the type designer) or a custom kern by the end user, such as in logo creation.
