---
id: mj-babss732
slug: unicode
name:
  zh: Unicode（统一码）
  en: Unicode
type: visual-style
domains:
  - design/typography
definition:
  zh: 给每个字符分配唯一编号的国际标准
  en: A universal standard that gives every character in the world's writing systems a unique number, so text can be shared across platforms.
checklist:
  - id: p1
    zh: 每个字符有唯一标识
    en: Each character has a unique identifier
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 同一标识适用于不同字体和语言
    en: The same identifier applies across typefaces and languages
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 规定有哪些字符，而非字形样子
    en: Defines which characters exist, not how they look
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 一个字符可对应多个字形
    en: One character may have several glyphs (e.g. swash or small cap A)
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: glyph
    boundary:
      zh: 字形是字符的具体图形，一个 Unicode 字符可有多个字形
      en: A glyph is one visual form of a character; one Unicode character can have several glyphs.
    src: ai-draft-claude-sonnet-5-5
  - term: character
    boundary:
      zh: 字符是语言单位，Unicode 是给它们编号的体系
      en: A character is the unit of language; Unicode is the system that assigns them identifiers.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 万国码
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字符编码标准
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字符编号
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 统一字符集
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: character code standard
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: universal character numbers
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Reference characters by Unicode: each character has a unique identifier shared across typefaces, while the font decides which glyph is shown.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用 Unicode（统一码）标识字符：每个字符有跨字体通用的唯一编号，具体显示哪个字形由字体决定。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - glyph
    - font
    - character
    - typeface
    - numerals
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
upstream_key: google-fonts-knowledge:unicode
---

Every single glyph in a font has an associated unicode reference: a unique identifier that corresponds with the same character in other typefaces, regardless of the language.

Unicode defines which characters exist; any given character will have a default glyph in the font—and perhaps more. For example, a capital A, swash capital A, and small cap A would be three different glyphs, but all options for the same character of “capital A”.

In theory every font can contain a custom set of characters—numeral-only fonts are not uncommon—but, in practice, most tend to cover a few well-defined character sets.
