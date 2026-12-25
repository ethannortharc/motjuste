---
id: mj-8zrd68g4
slug: flow-layout
name:
  zh: 流式布局（自动换行排列）
  en: Flow Layout (wrapping row)
type: ui-pattern
domains:
- design/layout
definition:
  zh: 宽度不一的元素依次横向排列，一行放不下就自动折到下一行，像文字换行一样。
  en: Items of differing widths sit side by side and continue on the next line when the row runs out.
checklist:
- id: p1
  zh: 每个元素保持自身内容宽度
  en: Items keep their own natural widths
  src: ai-draft-claude-opus-5-6
- id: p2
  zh: 元素高度一致、间距一致
  en: Items share the same height and the same gap
  src: ai-draft-claude-opus-5-6
- id: p3
  zh: 行尾参差不齐，不强制对齐
  en: Row ends are ragged, not aligned
  src: ai-draft-claude-opus-5-6
- id: p4
  zh: 上下行之间不形成对齐的列
  en: Items do not line up in columns between rows
  src: ai-draft-claude-opus-5-6
- id: p5
  zh: 容器变窄，行数随之增加
  en: A narrower container produces more rows
  src: ai-draft-claude-opus-5-6
aliases:
- text: 标签流
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 自动换行布局
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: Flex Wrap
  lang: en
  src: ai-draft-claude-opus-5-6
- text: Wrap Layout
  lang: en
  src: ai-draft-claude-opus-5-6
snippets:
- text: 'Use Flow Layout (wrapping row): items keep their own natural widths; items share the same height and the same gap; row ends are ragged, not aligned; items do not line up in columns between rows; a narrower container produces more rows.'
  lang: en
  model: '*'
  src: ai-draft-claude-opus-5-6
- text: 使用流式布局（Flow Layout）：每个元素保持自身内容宽度；元素高度一致、间距一致；行尾参差不齐，不强制对齐；上下行之间不形成对齐的列；容器变窄，行数随之增加。
  lang: zh
  model: '*'
  src: ai-draft-claude-opus-5-6
status: draft
provenance:
  '*': ai-draft-claude-opus-5-6
---

### Often confused with

Grid layout: items snap to shared columns of set width; here widths vary and nothing lines up vertically.

网格布局：元素对齐到统一的列；流式布局的元素宽窄不一，上下行不对齐。
