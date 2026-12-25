---
id: mj-je4s50vb
slug: responsive-reflow
name:
  zh: 响应式布局（响应式重排）
  en: Responsive Reflow
type: ui-pattern
domains:
- design/layout
definition:
  zh: 同一个页面的内容随屏幕宽度重新排布，手机上单栏，平板和桌面端逐步变成多栏。
  en: The same page content rearranged to suit different screen widths, from one column on phones to several on desktops.
checklist:
- id: p1
  zh: 手机、平板、桌面三种宽度下内容相同
  en: The same content appears at phone, tablet and desktop widths
  src: ai-draft-claude-opus-5-6
- id: p2
  zh: 栏数随宽度变化，如 1、2、4 栏
  en: The column count changes, for example 1, 2 and 4
  src: ai-draft-claude-opus-5-6
- id: p3
  zh: 窄屏上导航收成菜单图标
  en: Navigation folds into a menu icon on the narrow screen
  src: ai-draft-claude-opus-5-6
- id: p4
  zh: 文字保持可读，不会跟着整体缩小
  en: Text stays readable instead of shrinking with the frame
  src: ai-draft-claude-opus-5-6
- id: p5
  zh: 内容不被裁切，也不用横向滚动
  en: Nothing is cut off or needs sideways scrolling
  src: ai-draft-claude-opus-5-6
aliases:
- text: Responsive layout
  lang: en
  src: ai-draft-claude-opus-5-6
- text: Responsive web design
  lang: en
  src: ai-draft-claude-opus-5-6
- text: 自适应布局
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 多端适配
  lang: zh
  src: ai-draft-claude-opus-5-6
snippets:
- text: 'Use Responsive Reflow: the same content appears at phone, tablet and desktop widths; the column count changes, for example 1, 2 and 4; navigation folds into a menu icon on the narrow screen; text stays readable instead of shrinking with the frame; nothing is cut off or needs sideways scrolling.'
  lang: en
  model: '*'
  src: ai-draft-claude-opus-5-6
- text: 使用响应式布局（Responsive Reflow）：手机、平板、桌面三种宽度下内容相同；栏数随宽度变化，如 1、2、4 栏；窄屏上导航收成菜单图标；文字保持可读，不会跟着整体缩小；内容不被裁切，也不用横向滚动。
  lang: zh
  model: '*'
  src: ai-draft-claude-opus-5-6
status: draft
provenance:
  '*': ai-draft-claude-opus-5-6
---

### Often confused with

Proportional scaling: the whole desktop page simply shrinks and its text becomes tiny, while here blocks move and restack.

等比缩放：整个桌面页面直接缩小，字也变得很小；响应式是模块换位、重新堆叠。
