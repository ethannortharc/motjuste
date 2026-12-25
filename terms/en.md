---
id: mj-sy7rex9x
slug: en
name:
  zh: en（半身，字体相对单位）
  en: En
type: visual-style
domains:
  - design/typography
definition:
  zh: 等于 em 一半宽度的相对长度单位
  en: A unit of measurement based on half the width of the capital M in a particular typeface.
checklist:
  - id: p1
    zh: 大小是 em 的一半
    en: Half the size of an em
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 相对字号，例如 16px 字体下 1 en 为 8px
    en: Relative to font size, e.g. 16px type gives 1 en = 8px
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: en 破折号理论上宽一个 en，实际常常略窄
    en: The en dash is theoretically one en wide, though often narrower in practice
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: em
    boundary:
      zh: Em 等于字号，宽度是 en 的两倍
      en: Em equals the font size, twice the width of an en.
    src: ai-draft-claude-sonnet-5-5
  - term: dashes
    boundary:
      zh: 破折号是横线字符，en 是据以命名其宽度的单位
      en: Dashes are horizontal-bar characters; en is the unit that names the width of one of them.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 半个 em
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 半角宽度
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: en 单位
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 半身宽
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: half an em
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: en width
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use an en as half an em: at 16px type, one en is 8px. The en dash is named for this width.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 把 en（en）当作半个 em：16px 字体下 1 en 为 8px，en 破折号即以此宽度命名。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - unit
    - em
    - font
    - typeface
    - dashes
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:en
---

An en is a unit of measurement, half the size of an em, relative to the size of the font; therefore, in a typeface set at a font-size of 16px, one en is 8px.

The en dash is so named because its width, in theory, is one en—although in many fonts the en dash is somewhat narrower.
