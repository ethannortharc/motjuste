---
id: mj-p1pjk6v7
slug: shake-animation
name:
  zh: 抖动动画
  en: Shake animation
type: motion
domains:
- design/motion
definition:
  zh: 元素快速左右晃动几下后停止，用于提示错误或输入被拒绝。
  en: A quick side-to-side jolt of an element that signals an error or rejected input, then stops.
checklist:
- id: p1
  zh: 原位左右两侧出现残影位置
  en: Ghost positions appear to the left and right of the origin
  src: ai-draft-claude-opus-5-6
- id: p2
  zh: 位移幅度远小于元素宽度
  en: Offsets are small compared with the element's width
  src: ai-draft-claude-opus-5-6
- id: p3
  zh: 元素大小与形状不变
  en: The element keeps its size and shape
  src: ai-draft-claude-opus-5-6
- id: p4
  zh: 最终回到起始位置
  en: It ends exactly where it began
  src: ai-draft-claude-opus-5-6
- id: p5
  zh: 常伴随错误色或提示文字
  en: Error colour or a message often accompanies it
  src: ai-draft-claude-opus-5-6
aliases:
- text: 密码输错左右晃一下
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 输入框报错摇头效果
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 左右震动提示错误
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: wrong password wiggle
  lang: en
  src: ai-draft-claude-opus-5-6
- text: input box shakes on error
  lang: en
  src: ai-draft-claude-opus-5-6
- text: side-to-side error jiggle
  lang: en
  src: ai-draft-claude-opus-5-6
snippets:
- text: 'Use Shake animation: ghost positions appear to the left and right of the origin; offsets are small compared with the element''s width; the element keeps its size and shape; it ends exactly where it began; error colour or a message often accompanies it.'
  lang: en
  model: '*'
  src: ai-draft-claude-opus-5-6
- text: 使用抖动动画（Shake animation）：原位左右两侧出现残影位置；位移幅度远小于元素宽度；元素大小与形状不变；最终回到起始位置；常伴随错误色或提示文字。
  lang: zh
  model: '*'
  src: ai-draft-claude-opus-5-6
status: draft
provenance:
  '*': ai-draft-claude-opus-5-6
---

### Often confused with

Pulse animation: the element grows and shrinks in place; a shake keeps its size and shifts it sideways.

脉冲动画：元素在原地放大缩小；抖动动画大小不变，只左右移动。
