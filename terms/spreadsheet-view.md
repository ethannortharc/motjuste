---
id: mj-qb5p8azs
slug: spreadsheet-view
name:
  zh: 电子表格视图（表格编辑视图）
  en: Spreadsheet View
type: ui-pattern
domains:
- design/layout
definition:
  zh: 由可编辑单元格组成的网格，列标为字母、行号为数字，上方有编辑栏，选中区域高亮。
  en: A grid of editable cells with lettered columns, numbered rows, a formula bar and a highlighted selection.
checklist:
- id: p1
  zh: 列标是 A、B、C，行号是 1、2、3
  en: Columns are lettered and rows are numbered
  src: ai-draft-claude-opus-5-6
- id: p2
  zh: 每个单元格都有细网格线，空格也有
  en: Thin lines outline every cell, including empty ones
  src: ai-draft-claude-opus-5-6
- id: p3
  zh: 上方编辑栏显示当前单元格的内容或公式
  en: A formula bar above shows the active cell's content
  src: ai-draft-claude-opus-5-6
- id: p4
  zh: 选区有底色和边框，右下角带填充柄
  en: The selected range has a tint, a border and a corner handle
  src: ai-draft-claude-opus-5-6
- id: p5
  zh: 选区对应的行号、列标同步高亮
  en: Headers of the selected rows and columns are highlighted
  src: ai-draft-claude-opus-5-6
- id: p6
  zh: 数字右对齐，文字左对齐
  en: Numbers align right and text aligns left
  src: ai-draft-claude-opus-5-6
confusables:
- term: data-table
  boundary:
    zh: 数据表格：以查看为主，表头是字段名，行末有操作；没有字母列标、编辑栏和单元格选区。
    en: 'Data table: a read-only list with named columns and row actions, without lettered columns, formula bar or cell selection.'
  src: ai-draft-claude-opus-5-6
aliases:
- text: Spreadsheet grid
  lang: en
  src: ai-draft-claude-opus-5-6
- text: Sheet view
  lang: en
  src: ai-draft-claude-opus-5-6
- text: 类 Excel 表格
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 在线表格
  lang: zh
  src: ai-draft-claude-opus-5-6
snippets:
- text: 'Use Spreadsheet View: columns are lettered and rows are numbered; thin lines outline every cell, including empty ones; a formula bar above shows the active cell''s content; the selected range has a tint, a border and a corner handle; headers of the selected rows and columns are highlighted; numbers align right and text aligns left.'
  lang: en
  model: '*'
  src: ai-draft-claude-opus-5-6
- text: 使用电子表格视图（Spreadsheet View）：列标是 A、B、C，行号是 1、2、3；每个单元格都有细网格线，空格也有；上方编辑栏显示当前单元格的内容或公式；选区有底色和边框，右下角带填充柄；选区对应的行号、列标同步高亮；数字右对齐，文字左对齐。
  lang: zh
  model: '*'
  src: ai-draft-claude-opus-5-6
status: draft
provenance:
  '*': ai-draft-claude-opus-5-6
---

