---
id: mj-c1t5msbg
slug: grade
name:
  zh: 灰度级（Grade）
  en: Font grade
type: visual-style
domains:
  - design/typography
definition:
  zh: 只改笔画粗细、不改字宽的字体微调轴
  en: An attempt to keep type appearing consistent across different media, or in certain contexts.
checklist:
  - id: p1
    zh: 只调整字形笔画的粗细
    en: Adjusts only the stroke thickness of letterforms
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 字符宽度和排版保持不变
    en: Glyph width and text layout stay unchanged
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 用来补偿纸张、油墨扩散或反白文字等媒介差异
    en: Used to compensate for media differences such as paper stock, ink bleed or reversed text
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 目的是回到设计预期的字色浓淡，而不是改变设计
    en: Aims to restore the intended typographic color, not to change the design
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: weight
    boundary:
      zh: 字重加粗时通常也会改变字宽，灰度级只改笔画粗细
      en: Font weight usually changes glyph width as well; grade changes only stroke thickness.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 字重微调
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 笔画粗细微调
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不改宽度的加粗
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 反白字调粗
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: thicker strokes without changing width
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: font grade axis
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Grade
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: Use a font grade axis to adjust stroke thickness without changing glyph width, so text color stays consistent across media or in reversed (light on dark) text without reflow.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用字体的灰度级（Grade）轴调整笔画粗细而不改变字宽，使文字在不同媒介或反白场景下浓淡一致且不引起重新换行。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - color
    - body
    - text
    - weight
    - width
    - letterform
    - stroke
    - glyph
    - contrast
    - optical-sizes
    - variable-fonts
tasks:
  - id: visual-style/themes
    prompt: 'Write the HTML and CSS for a reading page that has a light theme and a dark theme. You may load fonts from Google Fonts. Typography: {{term}}. Reply with the code only.'
    output: code
    zh: 写有浅色和深色两套主题的阅读页的 HTML 和 CSS，可以用 Google Fonts，排版：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:grade
---

Originally conceived for printed newspapers to calibrate output from different presses, or different paper stocks, grade is an attempt to keep type appearing consistent across different media, or in certain contexts. Think of a newspaper (matte paper; more ink bleed) that also has a magazine-style weekend supplement (glossy paper; less ink bleed). This is a perfect use case for using different grades to achieve identical typographic color for the body text in both instances.

Unlike weight, which usually has an effect on width as well, grade alters only the thickness of the letterforms’ strokes without changing the width of the glyph. Although grade can alter contrast, it differs from optical sizing because its purpose is to compensate for differences in appearance and bring it back towards the intended design.

For screen reading, reversed (white on black or other light colors on dark background) type appears bolder than normal dark text on a light background. With printed text, the opposite is true (although the amount depends on the quality of the paper, as noted). In either case, a slight adjustment via grade can maintain the same visual effect.
