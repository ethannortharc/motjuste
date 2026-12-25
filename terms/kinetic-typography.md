---
id: mj-nht4rydk
slug: kinetic-typography
name:
  zh: 动态文字排印（Kinetic Typography）
  en: Kinetic Typography
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 让文字像动画一样移动、变形或逐字出现的设计风格
  en: A visual style that animates text, moving, morphing or revealing letters over time, to create emphasis and expression.
checklist:
  - id: p1
    zh: 文字本身是动画主体:字母、词或行随时间移动、变形或显现
    en: 'Text itself is the animated subject: letters, words or lines move, morph or reveal over time'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 动效承载含义，时间与运动方式与信息的强调、节奏或语气相匹配
    en: Motion carries meaning, with timing and movement matched to emphasis, rhythm or tone of the message
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 动画作用于字母、词或行层级(如拆分文字、逐字错位),而非整块文字简单淡入
    en: Animation operates at letter, word or line level (e.g. split text, per-character offsets), not just a whole block fading in
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 字体排印始终是画面的主导元素，而非背景或装饰
    en: Typography stays the dominant visual element, not a background or decoration
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 在关键时刻文字仍可读，最终会停留在清晰可辨的状态
    en: Text remains readable at key moments, settling into a legible state
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: bold-typography-mobile-poster
    boundary:
      zh: 粗体排版是静态的超大标题海报风格，文字本身不必运动
      en: Bold Typography is a static poster-like style of oversized headlines; its text need not move.
    src: ai-draft-claude-sonnet-5-5
  - term: lettering
    boundary:
      zh: 手绘字是手绘单个字形的艺术，不是让文字动起来
      en: Lettering is the art of drawing letters by hand, not animating text.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 文字动效
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 会动的文字
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 文字动画
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 打字机特效
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字母变形动画
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: animated text
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: moving letters
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: text motion effect
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design with kinetic typography. Use: animated text, scroll-triggered reveals, typing effects, letter-by-letter animations, morphing text, gradient text fills, oversized hero text, text as the main visual element.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 使用动态文字排印（Kinetic Typography）：用流畅的关键帧、打字或滚动触发效果让文字动起来。需尊重减少动态效果设置，提供无 JS 静态后备，并保证移动端性能。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:styles/kinetic-typography
---

Keywords: Motion text, animated type, moving letters, dynamic, typing effect, morphing, scroll-triggered text

### Effects & animation

@keyframes text animation, typing effect, background-clip: text, GSAP ScrollTrigger, split text

### Colors

Flexible - high contrast recommended, bold colors for emphasis, animation-friendly palette
Accent colors for emphasis, transition colors, gradient text fills

### Best for

Hero sections, marketing sites, video platforms, storytelling, creative portfolios, landing pages

### Do not use for

Long-form content, accessibility-critical, data interfaces, forms, elderly users

### Era / origin

2020s Modern

### CSS

`@keyframes for text animation, background-clip: text, GSAP SplitText, typing effect (steps()), transform on letters, scroll-triggered (Intersection Observer), variable fonts for morphing`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Text animations smooth
- Prefers-reduced-motion respected
- Fallback for no-JS
- Mobile performance ok
- Typing effect timed
- Scroll triggers work
