---
id: mj-j39ebckr
slug: stylistic-sets
name:
  zh: 风格集（Stylistic Sets）
  en: Stylistic sets
type: visual-style
domains:
  - design/typography
definition:
  zh: 可通过 OpenType 一次开启的一组备选字形
  en: Groupings of alternate glyphs that allow the user to switch on (via OpenType) sets of related alternate glyphs one at a time.
checklist:
  - id: p1
    zh: 一组相关的备选字形
    en: A group of related alternate glyphs
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 通过 OpenType 一次开启一组
    en: Switched on one set at a time via OpenType
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 一组可含多个字形（如 a、g、z），也可只有一个
    en: A set may hold several glyphs (e.g. a, g, z) or just one
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 默认名为 ss01、ss02 等，也可有易读名称
    en: Named by default as ss01, ss02, etc., or with human-readable names
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: alternates
    boundary:
      zh: 备选字形指单个备选字形，风格集是把它们成组开关
      en: Alternate glyphs are the individual substitute letterforms; stylistic sets group them to toggle together.
    src: ai-draft-claude-sonnet-5-5
  - term: style
    boundary:
      zh: 字体样式指正体、斜体等整体样式，不是备选字形分组
      en: Font style means overall variants like italic or regular, not groups of alternate glyphs.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 备选字形组
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: ss01
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体替换字形集
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: OpenType 风格集
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: style sets
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: ss01 alternate glyphs
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Enable the font's OpenType stylistic sets (e.g. ss01, ss02) to switch on a group of related alternate glyphs one set at a time.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 启用字体的 OpenType 风格集（Stylistic Sets，如 ss01、ss02），每次开启一组相关的备选字形。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - alternates
    - glyph
    - opentype
    - type-designer
    - type-foundry
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:stylistic_sets
---

Stylistic sets (sometimes written as “style sets”) are groupings of alternate glyphs that allow the user to switch on (via OpenType) sets of related alternate glyphs one at a time.

According to the personal tastes of the type designer or foundry, each style set might contain multiple alternate glyphs—for instance a different “a,” “g,” and “z”—or the set might be limited to just one character.

If the type designer goes to the trouble of giving their stylistic sets human-readable names, they may be named according to the characters they modify (e.g. the “Arrows, triangles and circles” set in Alegreya) rather than the default set names (“ss01”, “ss02”, etc.).
