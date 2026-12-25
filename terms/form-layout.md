---
id: mj-f2zdg8we
slug: form-layout
name:
  zh: 表单布局（表单页）
  en: Form Layout
type: ui-pattern
domains:
- design/layout
definition:
  zh: 把带标签的输入项按内容分组排列，配上提示和报错文字，最后用一个明确的主按钮提交。
  en: Labelled input fields arranged in clear groups, with hints and error messages beside them and one main submit button.
checklist:
- id: p1
  zh: 每个输入项都有标签，位置统一
  en: Every field has a visible label, all placed the same way
  src: ai-draft-claude-opus-5-6
- id: p2
  zh: 相关字段归为一组，有组标题
  en: Related fields sit together under a group heading
  src: ai-draft-claude-opus-5-6
- id: p3
  zh: 组间距明显大于字段间距
  en: Gaps between groups are larger than gaps between fields
  src: ai-draft-claude-opus-5-6
- id: p4
  zh: 提示文字用灰色小字放在输入框下方
  en: Helper text sits in small grey type under the field
  src: ai-draft-claude-opus-5-6
- id: p5
  zh: 出错的输入框变红框，旁边写明原因
  en: An error shows a red border and a message at that field
  src: ai-draft-claude-opus-5-6
- id: p6
  zh: 只有一个实色主按钮
  en: Only one button is filled with the main colour
  src: ai-draft-claude-opus-5-6
aliases:
- text: Form design
  lang: en
  src: ai-draft-claude-opus-5-6
- text: Input form
  lang: en
  src: ai-draft-claude-opus-5-6
- text: 表单设计
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 表单排版
  lang: zh
  src: ai-draft-claude-opus-5-6
snippets:
- text: 'Use Form Layout: every field has a visible label, all placed the same way; related fields sit together under a group heading; gaps between groups are larger than gaps between fields; helper text sits in small grey type under the field; an error shows a red border and a message at that field; only one button is filled with the main colour.'
  lang: en
  model: '*'
  src: ai-draft-claude-opus-5-6
- text: 使用表单布局（Form Layout）：每个输入项都有标签，位置统一；相关字段归为一组，有组标题；组间距明显大于字段间距；提示文字用灰色小字放在输入框下方；出错的输入框变红框，旁边写明原因；只有一个实色主按钮。
  lang: zh
  model: '*'
  src: ai-draft-claude-opus-5-6
status: draft
provenance:
  '*': ai-draft-claude-opus-5-6
---

### Often confused with

Settings page: rows of switches and options that apply one by one, while this is filled in and sent once with a submit button.

设置页：一行行开关和选项，各自即时生效；表单是填完后统一提交。
