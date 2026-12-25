---
id: mj-wnm3jz2x
slug: weight
name:
  zh: 字重
  en: Font weight
type: visual-style
domains:
  - design/typography
definition:
  zh: 字体笔画的粗细程度
  en: The overall thickness of a font’s stroke.
checklist:
  - id: p1
    zh: 字重是笔画的整体粗细，用 100 到 900 的数值设定，400 是常规，700 是粗体
    en: Weight is the overall thickness of the strokes, set as a number from 100 to 900, where 400 is regular and 700 is bold
    src: ai-draft-claude-opus-5-5
  - id: p2
    zh: 标题和强调用比正文更粗的字重
    en: Headings and emphasis use heavier weights than body text
    src: ai-draft-claude-opus-5-5
  - id: p3
    zh: 字重从极细（100）到极粗（900）分成多档，层级用其中几档明显不同的字重拉开
    en: Weights run in steps from thin (100) to black (900), and a hierarchy uses several clearly different steps from that range
    src: ai-draft-claude-opus-5-5
  - id: p4
    zh: 每款字体提供的字重档位不同，用到的字重都要是这款字体有的
    en: Each typeface has its own set of weights, and every weight used is one the typeface has
    src: ai-draft-claude-opus-5-5
  - id: p5
    zh: 可变字体可沿字重轴取中间值
    en: Variable fonts allow in-between weights along a weight axis
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: bold
    boundary:
      zh: 粗体只是字重中的一档，比常规重、比特粗轻
      en: Bold weight is one specific weight, heavier than Regular but lighter than extra bold
    src: ai-draft-claude-sonnet-5-5
  - term: stroke
    boundary:
      zh: 笔画是构成字符的线条本身，字重是这些线条的整体粗细
      en: Letterform stroke is the line forming a character; weight is the overall thickness of those lines
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 字体粗细
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字的粗细
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: font-weight
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 笔画粗细
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: font thickness
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: how bold the text is
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Weight
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: 'Set the font weight deliberately: use Regular for body text and a heavier weight such as Bold for headings. Weight is the overall stroke thickness, and a variable font can supply in-between values.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 有意识地设定字重（Weight）：正文用常规字重，标题用更粗的字重如粗体。字重指笔画整体的粗细，可变字体可提供中间值。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - typeface
    - stroke
    - font
    - regular
    - bold
    - axis
    - variable-fonts
    - type-designer
    - type-foundry
    - instance
tasks:
  - id: visual-style/hierarchy
    prompt: 'Write the HTML and CSS for the type hierarchy of a product marketing page: headline, subhead, body, captions and buttons. You may load fonts from Google Fonts. Typography: {{term}}. Reply with the code only.'
    output: code
    zh: 写产品宣传页的文字层级（标题、副标题、正文、图注、按钮）的 HTML 和 CSS，可以用 Google Fonts，排版：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:weight
---

Weight is the overall thickness of a typeface’s stroke in any given font. The most common weights are regular and bold, but weights can cover extremes from the very light to the very heavy. With the weight axis in variable fonts, that number is effectively unlimited.

Typically, font weights range from hairline and extra light at the lightest (i.e., thinnest) end of the spectrum, all the way to black or ultra at the heaviest (i.e., thickest). Note: the actual naming of individual weights is arbitrary and down to the individual type designer or type foundry.

Although different weights have traditionally been separated out into individual font files, variable fonts allow foundries to distribute all weights in one unified file. Variable fonts have also given freedom to the end user (the designer) to use bespoke weights in between the pre-defined instances by manipulating a variable font’s weight axis.
