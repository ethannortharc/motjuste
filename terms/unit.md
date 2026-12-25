---
id: mj-bvghm9xn
slug: unit
name:
  zh: 单位
  en: Typographic unit
type: visual-style
domains:
  - design/typography
definition:
  zh: 度量字号、行高、边距等的尺寸单位
  en: A way of measuring font size, line height, line-length, margins, etc. Points, pixels, and ems (or rems) are the units most relevant to today’s typesetting needs.
checklist:
  - id: p1
    zh: 用于度量字号、行高、行长、边距等
    en: Measures type-related sizes such as font size, line height, line length, margins
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 分绝对单位与相对单位
    en: Is absolute (points, picas, inches, cm) or relative (percent, em, rem, viewport units)
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 数字排版主要用点、像素、em 或 rem
    en: Digital work mostly uses points, pixels, ems or rems
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 标出字号比例中的关键数值
    en: Marks the key integers in a typographic scale
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: scale
    boundary:
      zh: 字阶是一组预设的字号间隔，单位只是度量的刻度
      en: A scale is a preset set of size intervals; a unit is just the measuring denomination.
    src: ai-draft-claude-sonnet-5-5
  - term: measure
    boundary:
      zh: 行宽指一行文字的长度，而非度量用的单位
      en: Line length (measure) is the length of a line of text, not the unit used to measure it.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 字号单位
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 尺寸单位
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: px 和 em 那些
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 排版度量单位
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: font size units
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: px vs em vs rem
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Unit
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: 'Specify sizes in appropriate units: relative units (em, rem) for web and apps, absolute units (points) for print.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用合适的单位（Unit）：网页和应用用相对单位（em、rem），印刷用绝对单位（点）。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - font
    - line-height-leading
    - measure
    - typography
    - typesetting
    - scale
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:unit
---

A unit is a way of measuring font size, line height, line length, margins, or virtually anything in the practice of typography. Multiple units are in existence, including many historic ones, but points, pixels, and ems (or rems) are the units most relevant to today’s digital typesetting needs. Units mark the key integers in a typographic scale.

Some units are *absolute*—they will always appear at exactly the same size (points, picas, inches, centimeters)—and some units are *relative*—their final size is dependent on their relation to other properties (percentages, ems, rems, viewport height, viewport maximum size, etc.).

In print, it usually makes the most sense to focus on absolute units. On the web and in apps, it usually makes the most sense to focus on relative units. It could be argued that pixel is both an absolute *and* relative unit, because although it takes no cues from other elements (in the way that rems or percentages might), the exact physical size of a pixel varies between computing devices.
