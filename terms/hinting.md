---
id: mj-aggbv6m3
slug: hinting
name:
  zh: 字体微调（Hinting）
  en: Hinting
type: visual-style
domains:
  - design/typography
definition:
  zh: 字体文件里的指令，帮助小字号低分辨率下清晰显示
  en: The process of including programmatic “hints” in a font file to help text rendering software accurately recreate a typeface’s design at a low resolution.
checklist:
  - id: p1
    zh: 提示数据内嵌在字体文件中
    en: Hint data is embedded in the font file
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 指令告诉光栅化程序该点亮哪些像素
    en: Instructions guide the rasterizer on which pixels to draw
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 针对低分辨率屏幕上的小字号
    en: Targets small sizes on low-resolution screens
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 目的是渲染后仍保持字形清晰可读
    en: Aims to keep the typeface's design legible when rendered
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: font-format
    boundary:
      zh: 字体格式是存放字体数据的文件类型，而微调只是其中的渲染指令
      en: Font file format is the file type holding font data; hinting is just one kind of rendering data inside it.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 字体提示
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体栅格优化
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 小字号显示优化
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体像素对齐
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: font hints
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: font pixel fitting
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Use fonts with hinting, meaning embedded instructions that guide the rasterizer on which pixels to draw, so text stays legible at small sizes on low-resolution screens.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用带有微调（Hinting）的字体，即字体文件内嵌的指令，指导光栅化程序点亮哪些像素，使文字在低分辨率屏幕的小字号下依然清晰。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - font
    - typeface
    - type
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:hinting
---

Hinting is the process of including programmatic data in a font file to help text rendering software represent a typeface legibly at small sizes, on low-resolution screens.

Until recently, with the arrival of high-resolution displays, hinting was a considerable concern when working with type on screen. 72dpi monitors were incapable of rendering the subtleties of type at small sizes, and hinting instructions were required to offer the rasterizer “hints” about which pixels to draw the type on.

Anti-aliasing technology improved the look of this rendering by allowing the software to define whether a pixel would be on (0; i.e., black), off (255; i.e., white), or any value in between. These grey pixels would soften the harshness of the black and white bitmaps. A similar technology called subpixel antialiasing allowed for only part of the pixel (the red, blue, or green component) to be turned on, thus achieving a similar effect with color.
