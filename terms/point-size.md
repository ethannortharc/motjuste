---
id: mj-82qf754p
slug: point-size
name:
  zh: 字号（磅值）
  en: Point size
type: visual-style
domains:
  - design/typography
definition:
  zh: 以磅为单位表示字体大小的度量
  en: A unit of measurement for type, employed for hundreds of years.
checklist:
  - id: p1
    zh: 是绝对单位，不同于 em、en、rem 等相对单位
    en: Is an absolute unit, unlike relative units such as em, en or rem
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 印刷中 1 磅等于 1/72 英寸
    en: Equals 1/72 inch in print
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 在 CSS 中 1 磅等于 1⅓ 像素
    en: Equals 1⅓ pixels in CSS
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 按字体的 em 缩放，字体中没有哪个部分恰好等于它
    en: Scales the font's em; no specific part of the font equals it
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: em
    boundary:
      zh: Em 是相对单位，等于当前字体大小，而磅是绝对单位
      en: Em is a relative unit equal to the current font size, whereas the point is absolute.
    src: ai-draft-claude-sonnet-5-5
  - term: x-height
    boundary:
      zh: x 高度是小写字母的高度，只约为字号的一半，不等于字号
      en: X-height is the height of lowercase letters, roughly half the point size, not the size itself.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 字体大小
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: pt 字号
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 磅数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字有多大
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: font size in points
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: pt unit
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Specify type size in points (pt): an absolute unit equal to 1/72 inch in print and 1⅓ px in CSS. Remember it scales the font''s em and does not match any single glyph measurement.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用磅（Point size）指定字号：它是绝对单位，印刷中等于 1/72 英寸，CSS 中等于 1⅓ 像素；它按字体的 em 缩放，不对应任何单一字形尺寸。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - unit
    - type
    - em
    - en
    - font
    - cap-height
    - x-height
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:point_size
---

“Point” is one of many units of measurement for type and the default unit used in contemporary print design. Like the pixel, the point is an absolute unit, as opposed to a relative unit such as an em, en, or rem.

The actual physical size of a point has varied throughout history, but since the mid-1980s, one point is equivalent to 1/72nd of an inch in print. Browsers have no concept of physical size and, although the size of an actual pixel varies, CSS defines a point as 1⅓ pixels.

But what is the point size of a font? Font rendering on screen or in print starts with scaling the font’s em to the desired point size. But there’s no specific part of a font that equals the point size, nor any combination of parts that necessarily add up to the point size. For Latin-based languages, the average capital height is about 70% of the point size. In an average font, the x-height is roughly half the point size. The font bounding box may approximately equal the point size, but there is no specific, required relationship. Thus, how large a given font is at a given point size varies, and is font-specific. If you set two different fonts at 16 point, very likely one will be larger than the other.
