---
id: mj-z0f1ype1
slug: font-picker
name:
  zh: 字体选择器
  en: Font picker
type: visual-style
domains:
  - design/typography
definition:
  zh: 让用户在界面中挑选字体的控件
  en: The part of a user interface that specifically allows the user to choose a font.
checklist:
  - id: p1
    zh: 是专门用于选择字体的界面控件
    en: A UI control specifically for choosing a font
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 通常是可滚动的可用字体下拉列表
    en: Usually a scrollable dropdown list of available fonts
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 常带有子菜单或二级下拉，用于选择字重和样式
    en: Often has a sub-menu or second dropdown for weights and styles
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 字体名用界面字体、各自字体显示，或附带预览
    en: Font names shown in the UI typeface, in their own typeface, or with a preview
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 部分软件滚动列表时会实时更新画布上选中的文字
    en: May live-update selected text on the canvas while scrolling
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 字体下拉菜单
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 选字体的菜单
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体选择框
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体列表控件
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: font dropdown
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: font selector menu
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Build a font picker: a scrollable dropdown of available fonts, each name previewed in its own typeface, with a secondary menu for weight and style.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 实现字体选择器（Font picker）：可滚动的字体下拉列表，每个字体名用自身字体预览，并带有选择字重和样式的二级菜单。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - font
    - weight
    - style
    - typeface
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:font_picker
---

The font picker is the part of a user interface that specifically allows the user to choose a font. Most commonly, this incorporates a scrollable dropdown list of available fonts, often with a sub-menu or secondary dropdown for picking particular instances, such as weights and styles.

Depending on the software, the font picker may show the list of fonts with their names set in either the standard typeface for that UI, each in their own typeface, or a combination of a regular list augmented with a preview. Some apps, such as those in Adobe’s Creative Cloud and Microsoft Word, also have the ability to automatically update the selected text on the canvas, as the user scrolls through the list in the font picker.
