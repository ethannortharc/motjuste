---
id: mj-5sb008cg
slug: scroll-snap
name:
  zh: 滚动吸附
  en: Scroll snap
type: motion
domains:
- design/motion
definition:
  zh: 滚动停止时，区块或条目总会自动对齐到视口中的指定位置。
  en: Scrolling that always comes to rest with a section or item aligned to a set position in the viewport.
checklist:
- id: p1
  zh: 静止时有一个条目与参考位置精确对齐
  en: At rest, one item lines up exactly with a guide position
  src: ai-draft-claude-opus-5-6
- id: p2
  zh: 条目尺寸规律或有明确对齐点
  en: Items have regular sizes or clear alignment points
  src: ai-draft-claude-opus-5-6
- id: p3
  zh: 相邻条目可能在边缘露出一部分
  en: Neighbouring items may peek in at the edges
  src: ai-draft-claude-opus-5-6
- id: p4
  zh: 不会停在随意的偏移位置
  en: No resting state is left at a random offset
  src: ai-draft-claude-opus-5-6
aliases:
- text: 滑动自动对齐
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 滚动停下自动卡到整屏
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 一滑就停在下一屏
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 列表松手后自动对准卡片
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: page locks to sections when scrolling
  lang: en
  src: ai-draft-claude-opus-5-6
- text: CSS snap points
  lang: en
  src: ai-draft-claude-opus-5-6
- text: scrolling that clicks into place
  lang: en
  src: ai-draft-claude-opus-5-6
snippets:
- text: 'Use Scroll snap: at rest, one item lines up exactly with a guide position; items have regular sizes or clear alignment points; neighbouring items may peek in at the edges; no resting state is left at a random offset.'
  lang: en
  model: '*'
  src: ai-draft-claude-opus-5-6
- text: 使用滚动吸附（Scroll snap）：静止时有一个条目与参考位置精确对齐；条目尺寸规律或有明确对齐点；相邻条目可能在边缘露出一部分；不会停在随意的偏移位置。
  lang: zh
  model: '*'
  src: ai-draft-claude-opus-5-6
status: draft
provenance:
  '*': ai-draft-claude-opus-5-6
---

### Often confused with

Free scrolling: the view can stop anywhere, leaving items cut at random; here the active item always meets the guide.

自由滚动：可停在任意位置，条目被随意截断；滚动吸附中当前条目始终对齐参考线。
