---
id: mj-qstk02nz
slug: fractions
name:
  zh: 分数字形
  en: Fraction glyphs
type: visual-style
domains:
  - design/typography
definition:
  zh: 字体里专门用来正确显示数学分数的字形
  en: The group of glyphs in any given typeface that's dedicated to the optimal rendering of mathematical fractions.
checklist:
  - id: p1
    zh: 分数用专用符号显示，如“3⁄4”，而不是普通数字“3/4”
    en: Fractions render as dedicated symbols, e.g. “3⁄4”, not plain numerals like “3/4”
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 可用时通过 OpenType 特性启用正确渲染
    en: Correct rendering is enabled via OpenType features where available
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 即使没有 OpenType，常见分数 ½、¼、¾ 通常也有 Unicode 码位
    en: Common fractions ½, ¼, ¾ often have Unicode points even without OpenType
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: ⅓、⅞ 等较少见的分数在多数字体中没有
    en: Less-common fractions like ⅓ or ⅞ are missing from most fonts
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: glyph
    boundary:
      zh: 字形是单个字符的图形表示，分数字形只是其中专用于分数的一组
      en: A glyph is any single character form; fractions are just the subset dedicated to mathematical fractions
    src: ai-draft-claude-sonnet-5-5
  - term: opentype
    boundary:
      zh: OpenType 是字体格式与技术，可启用分数特性，但本身不是分数字形
      en: OpenType is the font format and technology that can enable fractions; it is not the fraction glyphs themselves
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 分数符号
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 斜线分数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体里的分数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 上下小数字的分数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: typographic fractions
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: stacked or slashed fraction glyphs
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: proper fraction characters
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Fractions
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: Set fractions using proper fraction glyphs, e.g. “3⁄4” rather than “3/4”, enabling them through OpenType features. Fall back to the Unicode characters ½, ¼, ¾ only where the font has them.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用正确的分数字形（Fractions），例如“3⁄4”而不是“3/4”，并通过 OpenType 特性启用。仅在字体包含时才回退到 Unicode 字符 ½、¼、¾。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - glyph
    - typeface
    - opentype
    - unicode
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:fractions
---

When referencing “fractions” in typographic terms, we’re usually referring to the glyphs in any given typeface that are dedicated to the optimal rendering of the mathematical fractions themselves.

Fractions are much more legible when rendered correctly as symbols—e.g. “3⁄4”—rather than written out in regular numerals—e.g. “3/4”—so it’s desirable to enable this correct rendering via OpenType.

Even without OpenType, many fonts have Unicode points for the common fractions: ½, ¼, and ¾. Less-common fractions—⅓, ⅔, ⅛, ⅜, ⅜, ⅝, and ⅞—are not present in most fonts.
