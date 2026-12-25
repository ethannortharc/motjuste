---
id: mj-034cvcfc
slug: em
name:
  zh: em（全身，字体相对单位）
  en: Em
type: visual-style
domains:
  - design/typography
definition:
  zh: 等于当前字号大小的相对长度单位
  en: A unit of measurement, 1em is equal to the size of a font.
checklist:
  - id: p1
    zh: 相对单位：长度取决于当前使用的字号
    en: 'Relative unit: its length depends on the font size in use'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 1em 等于字号，例如 16px 字体下 1em 为 16px
    en: 1em equals the font size, e.g. 16px type gives 1em = 16px
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 基于 em 方框，即每个字形据以设计尺寸的方框
    en: Based on the em square, the box each glyph is sized relative to
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: em 破折号理论上宽一个 em，实际常常略窄
    en: The em dash is theoretically one em wide, though often narrower in practice
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: en
    boundary:
      zh: En 只有 em 的一半宽，16px 字号下为 8px
      en: En is half the size of an em, 8px at a 16px font size.
    src: ai-draft-claude-sonnet-5-5
  - term: point-size
    boundary:
      zh: 磅值是固定的绝对排版单位，em 则随字号变化
      en: Point size is a fixed typographic unit, while em scales with the font size.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 等于字号的单位
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: em 单位
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 相对字号的长度
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 全角宽度
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: font-size relative unit
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: em square
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use em units for this spacing: 1em equals the current font size (16px type gives 1em = 16px), so the values scale with the text.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 此处间距使用 em（em）单位：1em 等于当前字号（16px 字体下 1em 为 16px），数值随文字大小缩放。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - unit
    - font
    - typeface
    - glyph
    - dashes
    - en
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:em
---

An em is a unit of measurement, relative to the size of the font; therefore, in a typeface set at a font-size of 16px, one em is 16px.

The em square is the “box” that each glyph is sized relative to. So, at 12 points, the em square is 12 points wide. The boundary of the box typically sits slightly above the cap-height and slightly below the descender.

The em dash is so named because its width, in theory, is one em—although in many fonts the em dash is somewhat narrower. An *en* dash takes up approximately half the space of an em square.
