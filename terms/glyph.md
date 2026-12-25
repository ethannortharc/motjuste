---
id: mj-d338h2nm
slug: glyph
name:
  zh: 字形
  en: Glyph
type: visual-style
domains:
  - design/typography
definition:
  zh: 字体中对一个字符的某一种具体图形表示
  en: A single graphic shape that represents a character, or part of one, within a font.
checklist:
  - id: p1
    zh: 是代表某个字符的一种具体图形
    en: It is one specific visual shape that represents a character
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 在字体的字形表中占一个位置
    en: It occupies one slot in the font's glyph table
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 一个字符可有多个字形，如替代字形
    en: A single character can have multiple glyphs, such as alternates
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 一个字形可代表多个字符，如连字
    en: A single glyph can represent multiple characters, such as a ligature
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: character
    boundary:
      zh: 字符是抽象的语言单位，如字母或符号，不是具体图形
      en: A character is the abstract unit of language, such as a letter or mark, not a specific drawn shape.
    src: ai-draft-claude-sonnet-5-5
  - term: ligature
    boundary:
      zh: 连字是把多个字符合并为新形状的一种特殊字形
      en: A ligature is a special glyph that merges several characters into one new shape.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 字符的样子
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体里的单个图形
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字符图形
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字模
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: character shape in a font
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: single letter image in a font
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Treat each glyph as a single visual representation of a character in a font's glyph table. Remember one character may have several glyphs (alternates), and one glyph may stand for several characters (ligatures).
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 把字形（glyph）视为字体字形表中对某个字符的单个图形表示。注意一个字符可以有多个字形（替代字形），一个字形也可对应多个字符（连字）。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - character
    - font
    - unicode
    - type
    - alternates
    - ligature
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
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:glyph
---

A glyph is a single representation of a character. Every font has a Unicode character map that links (abstract) character IDs with how to display that character, using the default glyphs.

A single glyph takes up one space in a font’s glyph table—a database that sits inside a font file, organized in a standardized way according to Unicode recommendations.

While “glyph” and “character” are sometimes interchangeable when talking about type, a single character can have multiple glyphs (see alternates), and a single glyph can represent multiple characters (see ligatures).
