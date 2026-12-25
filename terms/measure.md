---
id: mj-zcsn4cgn
slug: measure
name:
  zh: 行宽
  en: Line length (measure)
type: visual-style
domains:
  - design/typography
definition:
  zh: 一行文字的长度，也就是文本块的宽度
  en: The length of a line of text.
checklist:
  - id: p1
    zh: 指单行文字的长度
    en: Refers to the length of a single line of text
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 在段落文本中等于整个文本块的宽度
    en: In paragraph text, equals the width of the whole text block
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 行不过窄以致频繁换行，也不过宽以致眼睛难以找到下一行
    en: Lines are neither so narrow that the reader jumps to new lines too often nor so wide that the eye loses the next line
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 行高随行宽调整，较长的行配更宽松的行距
    en: Line height is adjusted along with measure, with longer lines given more generous spacing
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: line-height-leading
    boundary:
      zh: 行高指行与行之间的垂直间距，行宽指每行的水平长度
      en: Line height is the vertical space between lines, while measure is the horizontal length of a line.
    src: ai-draft-claude-sonnet-5-5
  - term: readability
    boundary:
      zh: 可读性是文字阅读舒适度的整体结果，行宽只是影响它的一个因素
      en: Text readability is the overall comfort of reading text; measure is just one factor that affects it.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: line length
    lang: en
    src: google-fonts-knowledge
  - text: 一行文字多长
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 文本栏宽
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 每行字数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 段落宽度
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: width of a text line
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: text column width
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Measure
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: Set the measure (line length) of body text so lines are neither too narrow nor too wide for comfortable reading. Increase line height when lines get longer.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 为正文设置合适的行宽（measure），让每行既不太窄也不太宽，便于阅读；行变长时相应加大行高。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - text
    - readability
    - line-height-leading
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:measure_line_length
---

Measure is the name given to the length of a line of text. In paragraph text, this is therefore also the assumed width of the whole text block.

Measure is an important factor in creating readable text. Lines that are too *narrow* disrupt the reading experience by forcing the reader to jump to a new line too often; lines that are too *wide* disrupt the reading experience by making it more difficult for the reader to effortlessly move their eye to the next line. This can result in lines being missed or repeated unnecessarily.

It’s also worth noting that changes to the measure should also influence line height. Generally, longer lines need more generous line spacing.
