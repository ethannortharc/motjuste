---
id: mj-8nm95rns
slug: line-height-leading
name:
  zh: 行高
  en: Line height & leading
type: visual-style
domains:
  - design/typography
definition:
  zh: 相邻两行文字基线之间的垂直距离
  en: The vertical space between two lines of type, measured from the baseline of one line of type to the baseline of the next.
checklist:
  - id: p1
    zh: 在文字行之间垂直方向测量
    en: Measured vertically between lines of text
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 从一行基线量到下一行基线
    en: Measured from one baseline to the next baseline
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 可用像素、百分比等单位设置
    en: Can be set in units such as pixels, percentages or unitless values
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 传统上是字号加行间铅条的总和
    en: Traditionally font size plus lead strips between rows
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: baseline
    boundary:
      zh: 基线是文字所坐落的那条隐形线，行高是两条基线之间的距离
      en: Typographic baseline is the invisible line text rests on; line height is the distance between two baselines.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 行距
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 行间距
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 文字上下间距
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: leading
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: line spacing
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: space between lines of text
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Set the line height (leading) as the vertical distance from one baseline to the next, e.g. 1.5 times the font size for body text.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 设置行高（Line height / leading），即从一行基线到下一行基线的垂直距离，例如正文取字号的 1.5 倍。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - type
    - baseline
    - readability
    - text
    - typography
    - unit
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:line_height_leading
---

Line height is the vertical distance between two lines of type, measured from the baseline of one line of type to the baseline of the next. Traditionally, in metal type, this was the combined measurement of the font size and the strips of lead that were inserted between each row (called “leading”) of type.

Line height has a direct impact on the readability of text, so understanding it is one of the most fundamental typographic practices.

It’s possible to set the line height value in a number of units, as with font size, although those units could be different. For instance, we might set our font-size in pixels, but then declare the line height with a percentage value.
