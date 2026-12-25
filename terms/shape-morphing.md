---
id: mj-jcg2jfb6
slug: shape-morphing
name:
  zh: 形状变形
  en: Shape morphing
type: motion
domains:
- design/motion
definition:
  zh: 一个轮廓经由中间形态平滑变为另一个轮廓，过程中没有切换或淡化。
  en: One outline smoothly turns into another through in-between forms, without cutting or fading between them.
checklist:
- id: p1
  zh: 中间形态兼具两种轮廓的特征
  en: In-between forms blend features of both outlines
  src: ai-draft-claude-opus-5-6
- id: p2
  zh: 每一步边缘都清晰且不透明
  en: Edges stay crisp and fully opaque at every step
  src: ai-draft-claude-opus-5-6
- id: p3
  zh: 轮廓始终闭合连续
  en: The outline remains closed and continuous
  src: ai-draft-claude-opus-5-6
- id: p4
  zh: 对应的锚点从旧位置移动到新位置
  en: Matching points move from old to new positions
  src: ai-draft-claude-opus-5-6
confusables:
- term: cross-fade
  boundary:
    zh: 交叉淡化：两个形状以半透明图层同时可见；形状变形在任一时刻只有一个实心形状。
    en: 'Cross-fade: both shapes show at once as transparent layers; here there is only one solid shape at any moment.'
  src: ai-draft-claude-opus-5-6
aliases:
- text: 图形渐变成另一个图形
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 圆形慢慢变成星形
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: SVG路径变形动画
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 图标轮廓流畅地变成另一个
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: SVG path morph
  lang: en
  src: ai-draft-claude-opus-5-6
- text: circle smoothly turning into a star
  lang: en
  src: ai-draft-claude-opus-5-6
- text: shape tweening
  lang: en
  src: ai-draft-claude-opus-5-6
snippets:
- text: 'Use Shape morphing: in-between forms blend features of both outlines; edges stay crisp and fully opaque at every step; the outline remains closed and continuous; matching points move from old to new positions.'
  lang: en
  model: '*'
  src: ai-draft-claude-opus-5-6
- text: 使用形状变形（Shape morphing）：中间形态兼具两种轮廓的特征；每一步边缘都清晰且不透明；轮廓始终闭合连续；对应的锚点从旧位置移动到新位置。
  lang: zh
  model: '*'
  src: ai-draft-claude-opus-5-6
status: draft
provenance:
  '*': ai-draft-claude-opus-5-6
---

