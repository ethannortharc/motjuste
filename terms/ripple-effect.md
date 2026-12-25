---
id: mj-xykqe60k
slug: ripple-effect
name:
  zh: 涟漪效果
  en: Ripple effect
type: motion
domains:
- design/motion
definition:
  zh: 一种触控反馈：半透明圆形从按压点向外扩散，并在控件范围内逐渐淡出。
  en: Touch feedback in which a translucent circle spreads from the exact press point and fades within the control.
checklist:
- id: p1
  zh: 控件表面叠有半透明圆形
  en: A translucent circle lies over the control's surface
  src: ai-draft-claude-opus-5-6
- id: p2
  zh: 圆心位于按压点，常偏离控件中心
  en: The circle is centred on the press point, often off-centre
  src: ai-draft-claude-opus-5-6
- id: p3
  zh: 圆形被控件轮廓裁切
  en: The circle is clipped by the control's outline
  src: ai-draft-claude-opus-5-6
- id: p4
  zh: 色调比底色略浅或略深
  en: The tint is a lighter or darker shade of the surface
  src: ai-draft-claude-opus-5-6
- id: p5
  zh: 按钮文字始终清晰可读
  en: The label stays readable throughout
  src: ai-draft-claude-opus-5-6
aliases:
- text: 水波纹点击效果
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 安卓按钮点一下荡开的圈
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 手指按下扩散的半透明圆
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 点击波纹反馈
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: Material Design ink effect
  lang: en
  src: ai-draft-claude-opus-5-6
- text: circle spreading from where you tap
  lang: en
  src: ai-draft-claude-opus-5-6
- text: Android button tap wave
  lang: en
  src: ai-draft-claude-opus-5-6
snippets:
- text: 'Use Ripple effect: a translucent circle lies over the control''s surface; the circle is centred on the press point, often off-centre; the circle is clipped by the control''s outline; the tint is a lighter or darker shade of the surface; the label stays readable throughout.'
  lang: en
  model: '*'
  src: ai-draft-claude-opus-5-6
- text: 使用涟漪效果（Ripple effect）：控件表面叠有半透明圆形；圆心位于按压点，常偏离控件中心；圆形被控件轮廓裁切；色调比底色略浅或略深；按钮文字始终清晰可读。
  lang: zh
  model: '*'
  src: ai-draft-claude-opus-5-6
status: draft
provenance:
  '*': ai-draft-claude-opus-5-6
---

### Often confused with

Pulse animation: rings repeat outward beyond the element without any touch; this circle starts at the press point and stays inside.

脉冲动画：无需触碰，光环反复向元素外扩散；涟漪从按压点开始，并留在控件内部。
