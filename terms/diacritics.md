---
id: mj-j9bhr22c
slug: diacritics
name:
  zh: 变音符号
  en: Diacritics
type: visual-style
domains:
  - design/typography
definition:
  zh: 加在字母上方或下方、改变读音的小符号
  en: Small marks that appear above or below glyphs, usually to offer hints at pronunciation.
checklist:
  - id: p1
    zh: 位于字形上方或下方的小符号
    en: Small marks above or below a glyph
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 通常用来改变发音
    en: Usually alter pronunciation
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 仅指附加符号，而非整个字符
    en: Only the extra mark, not the whole character
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 许多语言必需，字体需要包含它们
    en: Required in many languages, so the typeface must include them
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: glyph
    boundary:
      zh: 字形是整个字符的图形，变音符号只是其中附加的标记
      en: A glyph is the whole character shape; a diacritic is only the added mark.
    src: ai-draft-claude-sonnet-5-5
  - term: character
    boundary:
      zh: 字符是语言的单个单位，变音符号只是附加在字符上的标记
      en: A character is a unit of language; a diacritic is only a mark added to it.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: accent marks
    lang: en
    src: google-fonts-knowledge
  - text: 重音符号
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字母上面的小点
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 音标符
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字母上的小符号
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: marks above letters
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Ensure the typeface supports the diacritics needed for all target languages, such as é, è, and those in Polish, Welsh and Turkish. Treat diacritics as marks above or below a letter, not whole characters like ø.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 确保字体支持所有目标语言所需的变音符号（Diacritics），如 é、è 以及波兰语、威尔士语和土耳其语的符号。变音符号是字母上下的标记，而不是像 ø 这样的完整字符。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - glyph
    - typeface
    - font
    - character
    - type-designer
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:diacritic_accent_marks
---

Diacritics are small marks that appear above or below glyphs, usually to alter pronunciation. They’re required in many languages, and we must ensure the typeface we’re using includes the diacritics we need for all the languages we need to typeset. Polish, Welsh, and Turkish, for instance, have diacritics absent from many common fonts.

In the French language, pronunciation of the “e” in a word differs depending on whether it appears without a diacritic, with the acute accent (é), or with the grave accent (è).

Diacritics shouldn’t be confused with so-called “foreign” characters; i.e., those not common in English. Diacritics refer only to the extra marks above or below the character, not the entire glyph as a whole. For instance, the Nordic letter “ø” is not simply an “o” with a diagonal bar added as a diacritic—it’s a unique character in itself. (Of course, in terms of its construction by the type designer, it would usually be based on the forms of the “o” character in the typeface.)
