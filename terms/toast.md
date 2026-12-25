---
id: mj-ac0vf8ft
slug: toast
name:
  zh: 轻提示（Toast）
  en: Toast notification
type: ui-pattern
domains:
- design/component
definition:
  zh: 短暂浮现在界面上的小型消息，用于确认某个事件，随后自动消失，不打断操作。
  en: Small temporary message that appears over the interface to confirm an event, then disappears without interrupting work.
checklist:
- id: p1
  zh: 靠近屏幕边缘的小浮框
  en: Small floating box near a screen edge
  src: ai-draft-claude-opus-5-6
- id: p2
  zh: 只有一行简短文字
  en: One short line of text
  src: ai-draft-claude-opus-5-6
- id: p3
  zh: 背后页面不变暗
  en: Page behind is not dimmed
  src: ai-draft-claude-opus-5-6
- id: p4
  zh: 可带状态图标或撤销链接
  en: May include a status icon or undo link
  src: ai-draft-claude-opus-5-6
aliases:
- text: 吐司提示
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 弹一下自己消失的提示
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 复制成功那种小黑条
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 几秒后自动消失的消息
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: message that disappears by itself
  lang: en
  src: ai-draft-claude-opus-5-6
- text: brief copied-successfully popup
  lang: en
  src: ai-draft-claude-opus-5-6
- text: auto-dismiss popup message
  lang: en
  src: ai-draft-claude-opus-5-6
snippets:
- text: 'Use Toast notification: small floating box near a screen edge; one short line of text; page behind is not dimmed; may include a status icon or undo link.'
  lang: en
  model: '*'
  src: ai-draft-claude-opus-5-6
- text: 使用轻提示（Toast notification）：靠近屏幕边缘的小浮框；只有一行简短文字；背后页面不变暗；可带状态图标或撤销链接。
  lang: zh
  model: '*'
  src: ai-draft-claude-opus-5-6
status: draft
provenance:
  '*': ai-draft-claude-opus-5-6
---

### Often confused with

Banner: spans the page width and stays until dismissed, while this message is small and brief.

横幅通知：横跨页面并保留到关闭为止，而轻提示小巧且短暂。
