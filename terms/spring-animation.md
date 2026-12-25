---
id: mj-5bf3gf6b
slug: spring-animation
name:
  zh: 弹簧动画
  en: Spring animation
type: motion
domains:
- design/motion
definition:
  zh: 元素先冲过目标位置，再以逐渐减小的幅度来回摆动，直至静止。
  en: Movement that shoots past its target, then swings back and forth in shrinking amounts until it settles.
checklist:
- id: p1
  zh: 至少有一个位置越过最终目标
  en: At least one position goes past the final target
  src: ai-draft-claude-opus-5-6
- id: p2
  zh: 每次摆动幅度都小于前一次
  en: Each swing is smaller than the one before
  src: ai-draft-claude-opus-5-6
- id: p3
  zh: 曲线是围绕目标线逐渐衰减的波形
  en: The graph is a decaying wave around the target line
  src: ai-draft-claude-opus-5-6
- id: p4
  zh: 元素最终准确停在目标位置
  en: The element ends exactly on the target
  src: ai-draft-claude-opus-5-6
aliases:
- text: 弹性动画
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: Q弹的动效
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 冲过头再弹回来停住
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 像果冻一样晃几下才停
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: bouncy overshoot and settle motion
  lang: en
  src: ai-draft-claude-opus-5-6
- text: iOS-style springy movement
  lang: en
  src: ai-draft-claude-opus-5-6
- text: elastic easing
  lang: en
  src: ai-draft-claude-opus-5-6
snippets:
- text: 'Use Spring animation: at least one position goes past the final target; each swing is smaller than the one before; the graph is a decaying wave around the target line; the element ends exactly on the target.'
  lang: en
  model: '*'
  src: ai-draft-claude-opus-5-6
- text: 使用弹簧动画（Spring animation）：至少有一个位置越过最终目标；每次摆动幅度都小于前一次；曲线是围绕目标线逐渐衰减的波形；元素最终准确停在目标位置。
  lang: zh
  model: '*'
  src: ai-draft-claude-opus-5-6
status: draft
provenance:
  '*': ai-draft-claude-opus-5-6
---

### Often confused with

Bounce easing: the object hits the target like a floor and rebounds without crossing it; a spring crosses to the far side.

弹跳缓动：物体碰到目标如同落地后弹回，不会越过；弹簧动画会冲到目标另一侧。
