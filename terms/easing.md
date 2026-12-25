---
id: mj-8dj5abqv
slug: easing
name:
  zh: 缓动
  en: Easing
type: motion
domains:
- design/motion
definition:
  zh: 运动在持续时间内加速或减速的变化方式，而非始终保持匀速。
  en: The way a movement speeds up or slows down over its duration instead of running at one constant rate.
checklist:
- id: p1
  zh: 等时间间隔的位置分布不均
  en: Equal-time positions are unevenly spaced
  src: ai-draft-claude-opus-5-6
- id: p2
  zh: 间距密处较慢，间距疏处较快
  en: Tight spacing marks slow parts, wide spacing marks fast parts
  src: ai-draft-claude-opus-5-6
- id: p3
  zh: 进度与时间的关系图为曲线而非直线
  en: The progress-over-time graph is a curve, not a straight line
  src: ai-draft-claude-opus-5-6
- id: p4
  zh: 起点和终点与匀速版本相同
  en: Start and end points match those of the linear version
  src: ai-draft-claude-opus-5-6
aliases:
- text: 缓动曲线
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 先快后慢的动画
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 动画不要匀速
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 起步和停下更自然的动效
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: ease-in ease-out
  lang: en
  src: ai-draft-claude-opus-5-6
- text: animation speed curve
  lang: en
  src: ai-draft-claude-opus-5-6
- text: motion that slows before stopping
  lang: en
  src: ai-draft-claude-opus-5-6
snippets:
- text: 'Use Easing: equal-time positions are unevenly spaced; tight spacing marks slow parts, wide spacing marks fast parts; the progress-over-time graph is a curve, not a straight line; start and end points match those of the linear version.'
  lang: en
  model: '*'
  src: ai-draft-claude-opus-5-6
- text: 使用缓动（Easing）：等时间间隔的位置分布不均；间距密处较慢，间距疏处较快；进度与时间的关系图为曲线而非直线；起点和终点与匀速版本相同。
  lang: zh
  model: '*'
  src: ai-draft-claude-opus-5-6
status: draft
provenance:
  '*': ai-draft-claude-opus-5-6
---

### Often confused with

Linear motion: equal-time positions are evenly spaced and the graph is a straight diagonal; easing bunches them at one or both ends.

匀速运动：等时间隔的位置均匀分布，曲线图为直线；缓动会让位置在一端或两端聚拢。
