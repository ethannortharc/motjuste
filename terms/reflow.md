---
id: mj-awgdbjcq
slug: reflow
name:
  zh: 重排（文字回流）
  en: Reflow
type: visual-style
domains:
  - design/typography
definition:
  zh: 字体等改动后，文字在行间上下移动重新断行
  en: The act of words, or parts of words, moving from one line of type to the line above or below because of a typographic change.
checklist:
  - id: p1
    zh: 发生了排版改动，如字号、字重或字体
    en: A typographic change occurs (font size, weight, or typeface)
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 词语移到上一行或下一行
    en: Words move to the line above or below
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 断行位置随之改变
    en: Line breaks change as a result
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 在屏幕上，视口宽度也决定每行字数
    en: On screens, viewport width also determines words per line
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 文字重新换行
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 文字回流
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 改字号后换行变了
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 文字自动重新断行
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: text rewrapping
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: words jump to next line
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: line breaks change
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Account for reflow: when font size, weight, or typeface changes, words will move between lines, so check that headings and text blocks still fit at different viewport widths.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 注意重排（Reflow）：字号、字重或字体改变时，文字会在行间移动，请检查标题和文本块在不同视口宽度下仍然适配。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - typography
    - text
    - font
    - weight
    - type
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:reflow
---

When a typographic change is made to text—such as increasing the font size, switching to a different weight, or moving to an entirely new font—it’s likely the lines of type will re-flow; that is, words that were set on one line prior to the change may then move to the line above or below.

In print, when a document has already been edited and designed, reflow can be problematic, such as text being cropped from the page when it no longer fits in its containing block.

On the web and on screens in general, designers tend not to be strict about reflow, because they’re targeting a wide variety of viewports, and it’s the viewport that determines how many words appear per line. This can lead to problems; for instance, a long heading may take up multiple lines on a mobile device, causing the reader to scroll in order to see the body of the content.
