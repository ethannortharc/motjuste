---
id: mj-3x497yxg
slug: monospaced
name:
  zh: 等宽字体
  en: Monospaced typeface
type: visual-style
domains:
  - design/typography
definition:
  zh: 每个字符占相同横向宽度的字体
  en: A grouping of typefaces in which all or most characters take up the same amount of horizontal space.
checklist:
  - id: p1
    zh: 所有或大多数字符横向宽度相同
    en: All or most characters share the same horizontal width
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 用在需要对齐的地方，如代码和数字列，因为每个字符都能上下对齐
    en: Used where alignment matters, such as code and columns of figures, because every character lines up
    src: ai-draft-claude-opus-5-5
  - id: p3
    zh: 不用于正文段落，正文仍用比例字体，因为等宽字母排成段落不好读
    en: Not used for running text, which stays in a proportional face because equal widths read poorly in paragraphs
    src: ai-draft-claude-opus-5-5
  - id: p4
    zh: 点名具体的等宽字体，例如 JetBrains Mono、Fira Code 或 IBM Plex Mono
    en: Specific monospaced faces are named, for example JetBrains Mono, Fira Code or IBM Plex Mono
    src: ai-draft-claude-opus-5-5
confusables:
  - term: condensed
    boundary:
      zh: 窄体指字体整体变窄，字符宽度仍可各不相同
      en: Condensed typeface means a narrower version of a typeface; character widths can still vary
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 代码字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 打字机字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 每个字一样宽的字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 等宽体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: fixed-width font
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: code font
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: typewriter font
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Monospaced
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: Use a monospaced typeface such as Roboto Mono or Source Code Pro, where all or most characters occupy the same horizontal width.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用等宽字体（Monospaced）,如 Roboto Mono 或 Source Code Pro,所有或大多数字符横向宽度相同。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - typeface
    - character
    - condensed
tasks:
  - id: visual-style/dev-docs
    prompt: 'Write the HTML and CSS for a page of developer documentation with code samples and a table of numbers. You may load fonts from Google Fonts. Typography: {{term}}. Reply with the code only.'
    output: code
    zh: 写带代码示例和数字表格的开发文档页的 HTML 和 CSS，可以用 Google Fonts，排版：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:monospaced
---

Monospaced typefaces are ones in which all or most characters take up the same amount of horizontal space. Code editors use monospaced typefaces by default.

As evidenced on any monospaced typeface (originally produced for typewriters), there are a number of common stylistic touches on common characters to account for this shared width, such as serifs on top of the stem on a lowercase “i,” or a heavily condensed lowercase “m.”

Examples of monospaced typefaces include Courier, Roboto Mono, Inconsolata, Source Code Pro, and IBM Plex Mono.
