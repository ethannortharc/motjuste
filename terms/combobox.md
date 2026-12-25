---
id: mj-mkzs3mzw
slug: combobox
name:
  zh: 组合框（可搜索下拉框）
  en: Combobox
type: ui-pattern
domains:
- design/component
definition:
  zh: 将文字输入与弹出列表结合的表单控件，用户可输入筛选并选取一个值。
  en: Form field combining typed input with a pop-up list, so users can filter and pick a value.
checklist:
- id: p1
  zh: 输入框中可见文字光标
  en: Text field with a visible typing cursor
  src: ai-draft-claude-opus-5-6
- id: p2
  zh: 输入框右侧有箭头
  en: Chevron at the right side of the field
  src: ai-draft-claude-opus-5-6
- id: p3
  zh: 下方紧接候选列表
  en: Suggestion list attached directly below
  src: ai-draft-claude-opus-5-6
- id: p4
  zh: 结果中匹配的字母被强调
  en: Matching letters emphasised in the results
  src: ai-draft-claude-opus-5-6
- id: p5
  zh: 有一个选项高亮
  en: One option highlighted
  src: ai-draft-claude-opus-5-6
aliases:
- text: 可输入的下拉框
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 带搜索的下拉菜单
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 边打字边筛选的选择框
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 能打字也能选的框
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: searchable dropdown
  lang: en
  src: ai-draft-claude-opus-5-6
- text: autocomplete select
  lang: en
  src: ai-draft-claude-opus-5-6
- text: dropdown you can type in
  lang: en
  src: ai-draft-claude-opus-5-6
snippets:
- text: 'Use Combobox: text field with a visible typing cursor; chevron at the right side of the field; suggestion list attached directly below; matching letters emphasised in the results; one option highlighted.'
  lang: en
  model: '*'
  src: ai-draft-claude-opus-5-6
- text: 使用组合框（Combobox）：输入框中可见文字光标；输入框右侧有箭头；下方紧接候选列表；结果中匹配的字母被强调；有一个选项高亮。
  lang: zh
  model: '*'
  src: ai-draft-claude-opus-5-6
status: draft
provenance:
  '*': ai-draft-claude-opus-5-6
---

### Often confused with

Select menu: only lets users pick from a list, while this field also accepts typing.

选择器：只能从列表中选取，而组合框还可以输入文字。
