---
id: mj-xb7jh5jc
slug: diff-view
name:
  zh: 差异对比视图（Diff 视图）
  en: Diff View
type: ui-pattern
domains:
- design/layout
definition:
  zh: 把同一份内容的新旧两版左右并排，新增行标绿，删除行标红，改动一目了然。
  en: Two versions of a text shown side by side, with added lines in green and removed lines in red.
checklist:
- id: p1
  zh: 左边旧版，右边新版
  en: Old version on the left, new version on the right
  src: ai-draft-claude-opus-5-6
- id: p2
  zh: 删除行为红底，带减号
  en: Removed lines have a red tint and a minus sign
  src: ai-draft-claude-opus-5-6
- id: p3
  zh: 新增行为绿底，带加号
  en: Added lines have a green tint and a plus sign
  src: ai-draft-claude-opus-5-6
- id: p4
  zh: 两侧各有行号
  en: Each side has its own line numbers
  src: ai-draft-claude-opus-5-6
- id: p5
  zh: 未改动的行左右对齐，缺行处用空白补位
  en: Unchanged lines stay level, with blank filler where needed
  src: ai-draft-claude-opus-5-6
- id: p6
  zh: 行内改动的字词底色更深
  en: Changed words inside a line have a stronger tint
  src: ai-draft-claude-opus-5-6
aliases:
- text: Side-by-side diff
  lang: en
  src: ai-draft-claude-opus-5-6
- text: Split diff
  lang: en
  src: ai-draft-claude-opus-5-6
- text: 代码对比
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 版本对比
  lang: zh
  src: ai-draft-claude-opus-5-6
snippets:
- text: 'Use Diff View: old version on the left, new version on the right; removed lines have a red tint and a minus sign; added lines have a green tint and a plus sign; each side has its own line numbers; unchanged lines stay level, with blank filler where needed; changed words inside a line have a stronger tint.'
  lang: en
  model: '*'
  src: ai-draft-claude-opus-5-6
- text: 使用差异对比视图（Diff View）：左边旧版，右边新版；删除行为红底，带减号；新增行为绿底，带加号；两侧各有行号；未改动的行左右对齐，缺行处用空白补位；行内改动的字词底色更深。
  lang: zh
  model: '*'
  src: ai-draft-claude-opus-5-6
status: draft
provenance:
  '*': ai-draft-claude-opus-5-6
---

### Often confused with

Track changes: edits are marked inside one document with strikethrough and underline, while this places two versions in separate columns.

修订模式：在同一份文档里用删除线和下划线标出改动；差异对比是两版分栏并排。
