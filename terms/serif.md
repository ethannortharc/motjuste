---
id: mj-w9p0caqk
slug: serif
name:
  zh: 衬线
  en: Serif
type: visual-style
domains:
  - design/typography
definition:
  zh: 字画笔端的小装饰笔画，或带这类装饰的字体
  en: A small decorative stroke at the end of a letter's main strokes, or the type design family that uses such strokes.
checklist:
  - id: p1
    zh: 字符笔画末端带有小的装饰笔画或线条
    en: Small marks or lines appear at the ends of character strokes
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 也指字形采用这类装饰的字体类别
    en: Also names the typefaces whose letterforms use such marks
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 分为几种风格，如旧式、过渡体、现代体（Didone）和粗衬线，笔画对比和轴线各不相同
    en: Comes in distinct styles, such as old-style, transitional, didone and slab, which differ in contrast and stress
    src: ai-draft-claude-opus-5-5
  - id: p4
    zh: 点名具体的衬线字体，例如 EB Garamond、Merriweather、Noto Serif 或 Source Serif 4
    en: Specific serif faces are named, for example EB Garamond, Merriweather, Noto Serif or Source Serif 4
    src: ai-draft-claude-opus-5-5
confusables:
  - term: sans-serif
    boundary:
      zh: 无衬线字体的笔画末端没有衬线装饰
      en: Sans serif typefaces have no serifs at stroke ends.
    src: ai-draft-claude-sonnet-5-5
  - term: slab-serif
    boundary:
      zh: 粗衬线衬线粗厚，构造更接近无衬线
      en: Slab serif has heavy, block-like serifs and is constructed closer to sans serifs.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 衬线字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字脚带小尾巴的字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 宋体那种
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 有脚的字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: font with little feet
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: typeface with strokes at letter ends
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Set the text in a serif typeface, one whose letterforms have small marks at the ends of strokes, such as EB Garamond, Merriweather, or Source Serif 4.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请使用衬线（Serif）字体排版，即笔画末端带有小装饰笔画的字体，如 EB Garamond、Merriweather 或 Source Serif 4。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - character
    - stroke
    - typeface
    - letterform
    - classification
tasks:
  - id: visual-style/typeface-choice
    prompt: 'Choose the typefaces for the website of an architecture studio, and write the CSS font stacks and type scale, with a short comment on why you chose them. Typeface choice: {{term}}. Reply with the code only.'
    output: code
    zh: 给一家建筑事务所的网站选字体，写出 CSS 字体栈和字号阶梯，并简短注释理由，字体选择：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:serif
---

“Serif” refers to either the mark or line that can sometimes appear at the end of a character’s stroke, or the collective name for typefaces that use serifs in their design.

We often refer to serif typefaces simply as “serifs,” but really we’re describing a serif typeface with a design that uses serifs in its letterforms. There are many sub-genres of serif type. For a detailed look at classifications broken down by genre and historical period, please read our article, “Making sense of typographic classifications.”

Examples of serif typefaces include EB Garamond, Merriweather, Noto Serif, Source Serif 4, and Alegreya.
