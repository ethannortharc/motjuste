---
id: mj-xsgpwq8x
slug: ordinals
name:
  zh: 序数标记
  en: Ordinal indicators
type: visual-style
domains:
  - design/typography
definition:
  zh: 数字旁的小字母，如1st里的st
  en: The small letters that appear next to a numeral.
checklist:
  - id: p1
    zh: 小字母紧跟数字，如1st、2nd
    en: Small letters sit next to a numeral, as in 1st or 2nd
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 字母经专门绘制并调整间距，而非简单缩小
    en: Letters are drawn and spaced in proportion, not merely shrunk
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 可通过OpenType启用
    en: Can be activated through OpenType
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: small-caps
    boundary:
      zh: 小型大写字母是与小写字母搭配的小号大写字母，不是跟在数字后的字母
      en: Small caps are small uppercase letterforms set with lowercase text, not letters attached to numerals
    src: ai-draft-claude-sonnet-5-5
  - term: numerals
    boundary:
      zh: 数字字形是表示数字本身的字形，序数标记是跟在其旁的字母
      en: Typographic numerals are the glyphs that represent numbers; ordinals are the letters beside them
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 1st旁边的小字母
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 数字后的上标字母
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 序数词缩写
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 第几的小字
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: small letters after numbers like 1st
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: superscript st nd rd
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Ordinals
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: Set ordinals (ordinals) such as 1st and 2nd with the OpenType ordinal feature, using properly drawn small letters rather than shrunken or faux superscripts.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用 OpenType 的序数特性设置序数标记（ordinals），如 1st、2nd，使用专门绘制的小字母，而非缩小或伪上标。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - numerals
    - typeface
    - character
    - small-caps
    - text
    - opentype
    - optical-sizes
    - glyph
    - font
    - faux
tasks:
  - id: visual-style/race-results
    prompt: 'Write the HTML and CSS for a page of race results that lists finishing positions and dates. You may load fonts from Google Fonts. Typography: {{term}}. Reply with the code only.'
    output: code
    zh: 写列出名次和日期的比赛成绩页的 HTML 和 CSS，可以用 Google Fonts，排版：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:ordinals
---

Ordinals are the small letters that appear next to a numeral. English examples include the “st” in “1st” (“first”), or “nd” in “2nd” (“second”).

In English, deciding whether to use ordinals is a matter of a publisher’s house style. In French and Spanish, usage is much more common.

In most typefaces, these characters are not merely “shrunk” versions of their regular counterparts; they, like small caps, are drawn and spaced to be in proportion to the rest of the text, and can be activated by OpenType. In effect, they’re optically sized.
