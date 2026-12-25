---
id: mj-qk5thhge
slug: motion-driven
name:
  zh: 动效驱动的网页设计
  en: Motion-driven web design
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 以滚动、视差、入场等动画为核心的视觉风格
  en: A visual style built around animation, using scroll effects, parallax, entrance animations and smooth transitions as its main expressive tools.
checklist:
  - id: p1
    zh: 动画是整体体验的主要表现手段，而非附加点缀
    en: Animation is the primary expressive device of the whole experience, not an add-on
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 内容随用户滚动而显现或变化
    en: Content is revealed or transformed as the user scrolls
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 视差图层以不同速度移动，营造纵深感
    en: Parallax layers move at different speeds to create depth
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 元素以编排好的入场动画出现
    en: Elements enter with choreographed entrance animations
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 页面或区块间切换使用连贯过渡，而非生硬跳转
    en: Navigation between pages or sections uses continuous transitions rather than hard cuts
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: parallax-storytelling
    boundary:
      zh: 视差叙事专注用多层视差讲故事，动效驱动涵盖更广的各类动画
      en: Parallax Storytelling focuses on telling a story through layered parallax; Motion-driven web design covers animation of all kinds.
    src: ai-draft-claude-sonnet-5-5
  - term: scroll-triggered-storytelling
    boundary:
      zh: 滚动触发叙事是由滚动推进内容的叙事结构，而非整体动效风格
      en: Scrollytelling is a narrative structure advanced by scrolling, not an overall animation-heavy style.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 满屏动画的网页风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 滚动视差动效风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 动画很多的页面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 重动效设计
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: animation-heavy website
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: scroll and parallax effects
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: lots of motion design
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Motion-Driven
    lang: en
    src: ui-ux-pro-max
  - text: 动效驱动
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Build an animation-heavy interface with scroll-triggered animations, microinteractions, parallax scrolling (3-5 layers), smooth transitions (300-400ms), entrance animations, page transitions. Use Intersection Observer for scroll effects, transform for performance, GPU acceleration.
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 采用动效驱动（Motion-Driven）风格：滚动触发动画、3 到 5 层视差、流畅的入场动画和顺滑的页面切换，使用 GPU 加速，并尊重 prefers-reduced-motion 设置。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: visual-style/car
    prompt: 'Build a one-page website for a new electric car model as one self-contained HTML file with inline CSS and JavaScript. No external assets or libraries. Visual style: {{term}}. Reply with the HTML only.'
    output: html
    zh: 用一个自包含的 HTML 文件（可用 JavaScript）做一款新电动车的单页网站，视觉风格：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: ui-ux-pro-max:styles/motion-driven
---

Keywords: Animation-heavy, microinteractions, smooth transitions, scroll effects, parallax, entrance anim, page transitions

### Effects & animation

Scroll anim (Intersection Observer), hover (300-400ms), entrance, parallax (3-5 layers), page transitions

### Colors

Bold colors emphasize movement, high contrast animated, dynamic gradients, accent action colors
Transitional states, success (Green #22C55E), error (Red #EF4444), neutral feedback

### Best for

Portfolio sites, storytelling platforms, interactive experiences, entertainment apps, creative, SaaS

### Do not use for

Data dashboards, critical accessibility, low-power devices, content-heavy, motion-sensitive

### Era / origin

2020s Modern

### CSS

`animation: @keyframes scroll-reveal, transform: translateY/X, Intersection Observer API, will-change: transform, scroll-behavior: smooth, animation-duration: 300-400ms`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Scroll animations active
- Parallax 3-5 layers
- Entrance animations smooth
- Page transitions fluid
- GPU accelerated
- Prefers-reduced-motion respected
