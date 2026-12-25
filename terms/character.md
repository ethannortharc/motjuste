---
id: mj-rf6tfe61
slug: character
name:
  zh: 字符
  en: Typographic character
type: visual-style
domains:
  - design/typography
definition:
  zh: 语言中的单个单位，如一个字母或标点
  en: A single unit of language, such as a letter or mark.
checklist:
  - id: p1
    zh: 是单个抽象单位，如字母或标点
    en: Is a single abstract unit such as a letter or punctuation mark
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 由 Unicode 字符编号标识，而非外观
    en: Is identified by a Unicode character ID, not by its look
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 一个字符可有多个字形（备选字形）
    en: One character can have multiple glyphs (alternates)
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 一个字形可代表多个字符（连字）
    en: One glyph can represent multiple characters (ligatures)
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: glyph
    boundary:
      zh: 字形是字符在字体中的具体视觉形状，而字符是抽象单位
      en: A glyph is the specific visual shape in a font, while a character is the abstract unit.
    src: ai-draft-claude-sonnet-5-5
  - term: unicode
    boundary:
      zh: Unicode 是给字符分配唯一编号的标准，而不是字符本身
      en: Unicode is the standard that assigns unique identifiers to characters, not the characters themselves.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 单个文字
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 一个字
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字母或符号
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 文字单位
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: single letter or mark
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: text unit
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: letter or punctuation
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Character
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: 'Treat a character as an abstract unit of language, like a letter or punctuation mark, distinct from its glyph: one character may have several glyphs, and one glyph may stand for several characters.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 把字符（character）视为语言的抽象单位，如字母或标点，与字形（glyph）不同：一个字符可有多个字形，一个字形也可对应多个字符。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - glyph
    - font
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
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:character
---

A character is a single unit of language, such as a letter or punctuation mark. The term is closely related to—but not the same as—a glyph.

Every font has a Unicode character map that links (abstract) character IDs with how to display that character, using the default glyphs.

While the two terms are sometimes interchangeable when talking about type, a single character can have multiple glyphs (see alternates), and a single glyph can represent multiple characters (see ligatures).
