---
id: mj-t9azy96b
slug: parallax-storytelling
name:
  zh: 视差叙事
  en: Parallax Storytelling
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 用多层视差滚动一步步讲故事的页面风格
  en: A visual style that tells a story through scroll-driven, layered parallax sections that unfold progressively as the user scrolls.
checklist:
  - id: p1
    zh: 滚动时背景与前景图层以不同速度移动
    en: Background and foreground layers move at different speeds as the user scrolls
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 内容按章节或场景组织成有先后顺序的叙事
    en: Content is organized as a sequential narrative with chapters or scenes
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 元素随滚动位置逐步出现
    en: Elements are revealed progressively, triggered by scroll position
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 滚动位置决定叙事节奏，而非点击或计时器
    en: Scroll position drives the story's pacing, rather than clicks or timers
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 章节之间以电影式方式过渡，氛围或场景随之变化
    en: Sections transition cinematically, with changing mood or scenery
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: parallax-scroll
    boundary:
      zh: 视差滚动只是图层不同速度滚动的单个动效，不含叙事结构
      en: Parallax Scroll is just the single effect of layers moving at different speeds, without a narrative structure
    src: ai-draft-claude-sonnet-5-5
  - term: scroll-triggered-storytelling
    boundary:
      zh: 滚动叙事靠滚动触发内容出现，不一定使用分层视差
      en: Scrollytelling reveals content on scroll and does not necessarily use layered parallax
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Parallax
    lang: en
    src: ui-ux-pro-max
  - text: 滚动讲故事的网页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 多层视差长页面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 沉浸式滚动叙事
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 品牌故事滚动页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: scrolling story website with layered parallax
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: immersive scroll narrative
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design a parallax storytelling page. Use: scroll-driven narrative, layered backgrounds (3-5 layers), fixed/sticky sections, cinematic transitions, progressive disclosure, full-screen chapters, depth perception.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 采用视差叙事（Parallax Storytelling）：滚动驱动、多层视差、逐段推进的叙事页面。需提供移动端替代方案、跳过选项和减少动效的降级方案，并优化性能。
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
upstream_key: ui-ux-pro-max:styles/parallax-storytelling
---

Keywords: Scroll-driven, narrative, layered scrolling, immersive, progressive disclosure, cinematic, scroll-triggered

### Effects & animation

transform: translateY(scroll), position: fixed/sticky, perspective: 1px, scroll-triggered animations

### Colors

Story-dependent, often gradients and natural colors, section-specific palettes
Section transition colors, depth layer colors, narrative mood colors

### Best for

Brand storytelling, product launches, case studies, portfolios, annual reports, marketing campaigns

### Do not use for

E-commerce, dashboards, mobile-first, SEO-critical, accessibility-required

### Era / origin

2020s Modern

### CSS

`position: fixed/sticky, transform: translateY(calc()), perspective: 1px, z-index layering, scroll-snap-type, Intersection Observer for triggers, will-change: transform`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Layers parallax smoothly
- Story flows naturally
- Mobile alternative provided
- Performance optimized
- Skip option available
- Reduced motion fallback
