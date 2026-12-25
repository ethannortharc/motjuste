---
id: mj-ed56yjan
slug: homoglyph
name:
  zh: 同形异义字符（Homoglyph）
  en: Homoglyph
type: visual-style
domains:
  - design/typography
definition:
  zh: 外形相同或极像但含义不同的字符
  en: A glyph with a design that can appear indistinguishable from—or at least very similar to—another glyph with a separate meaning.
checklist:
  - id: p1
    zh: 两个字形看起来相同或非常相似
    en: Two glyphs look identical or very similar
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 这些字形含义不同，是不同的字符
    en: The glyphs carry different meanings or are different characters
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 可出现在同一字体内（I、l、1；连字符与减号）
    en: May occur within a typeface (I, l, 1; dashes vs minus)
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 可跨文字出现（拉丁 H 与希腊 Η）
    en: May occur across scripts (Latin H vs Greek eta)
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 会影响读屏软件、搜索和排序
    en: Causes issues for screen readers, search and sorting
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: glyph
    boundary:
      zh: 字形是字符的单个图形表示，同形异义字符是外观近似但含义不同的一对字形
      en: A glyph is any single visual representation of a character; homoglyphs are glyphs that look alike but mean different things.
    src: ai-draft-claude-sonnet-5-5
  - term: legibility
    boundary:
      zh: 易读性指字形能否被正确辨认，同形异义字符是造成辨认困难的原因之一
      en: Type legibility is how correctly glyphs can be identified; homoglyphs are one cause of poor legibility.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 长得一样的字符
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 形近字符
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: I和l和1分不清
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 看起来一样的字母
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: look-alike characters
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: identical looking letters
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Avoid homoglyph confusion: make look-alike characters such as uppercase I, lowercase l and numeral 1, or Latin and Greek H, distinguishable, and use the semantically correct character so screen readers, search and sorting work.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 避免同形异义字符（Homoglyph）造成混淆：让大写 I、小写 l、数字 1 等形近字符可以区分，并使用语义正确的字符，确保读屏、搜索和排序正常。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - glyph
    - legibility
    - character
    - dashes
    - greek-script
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:homoglyph
---

A homoglyph is a glyph with a design that can appear indistinguishable from—or at least very similar to—another glyph with a separate meaning.

An uppercase I, lowercase l, and numeral 1 can appear near-identical in some typefaces, which presents a legibility problem. If the wrong character is used, it can confuse screen reading software and cause potential issues with searching and sorting. In some typefaces, there can be too subtle a distinction between different dashes and the minus character.

Homoglyphs also manifest themselves across different languages and/or scripts. An “H” glyph in English is not the same, semantically, as the look-alike “H” glyph (for the “eta” character) in Greek, for instance. This isn’t a problem in print, but is an issue for any on-screen type, which is subject to being copied and pasted, and read aloud by screen reading software.
