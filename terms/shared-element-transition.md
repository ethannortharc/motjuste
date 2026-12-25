---
id: mj-f0qcjq10
slug: shared-element-transition
name:
  zh: 共享元素过渡
  en: Shared element transition
type: motion
domains:
- design/motion
definition:
  zh: 同时存在于前后两个界面的元素，从原位置连续移动并缩放到新位置。
  en: An item present in two views moves and resizes continuously from its old place to its new one.
checklist:
- id: p1
  zh: 同一元素出现在前后两个界面
  en: The same item appears in both views
  src: ai-draft-claude-opus-5-6
- id: p2
  zh: 元素在两个界面中的大小和位置不同
  en: Its size and position differ between views
  src: ai-draft-claude-opus-5-6
- id: p3
  zh: 中间帧连接起始与结束位置
  en: In-between frames link the two positions
  src: ai-draft-claude-opus-5-6
- id: p4
  zh: 周围内容淡入淡出，该元素保持清晰
  en: Surrounding content fades while the item stays solid
  src: ai-draft-claude-opus-5-6
- id: p5
  zh: 圆角或裁切在途中随之变化
  en: Corner radius or crop adjusts along the way
  src: ai-draft-claude-opus-5-6
confusables:
- term: page-transition
  boundary:
    zh: 页面转场：整个屏幕一起滑动或淡化；共享元素过渡中可看到某个元素在两种布局间移动。
    en: 'Page transition: the whole screen slides or fades as one; here a single item visibly travels between the two layouts.'
  src: ai-draft-claude-opus-5-6
aliases:
- text: 点缩略图放大成详情页大图
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 图片从列表飞到详情页
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 换页时同一张图连着动
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: Hero动画
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: hero animation between screens
  lang: en
  src: ai-draft-claude-opus-5-6
- text: thumbnail grows into detail page
  lang: en
  src: ai-draft-claude-opus-5-6
- text: matched geometry effect
  lang: en
  src: ai-draft-claude-opus-5-6
snippets:
- text: 'Use Shared element transition: the same item appears in both views; its size and position differ between views; in-between frames link the two positions; surrounding content fades while the item stays solid; corner radius or crop adjusts along the way.'
  lang: en
  model: '*'
  src: ai-draft-claude-opus-5-6
- text: 使用共享元素过渡（Shared element transition）：同一元素出现在前后两个界面；元素在两个界面中的大小和位置不同；中间帧连接起始与结束位置；周围内容淡入淡出，该元素保持清晰；圆角或裁切在途中随之变化。
  lang: zh
  model: '*'
  src: ai-draft-claude-opus-5-6
status: draft
provenance:
  '*': ai-draft-claude-opus-5-6
---

