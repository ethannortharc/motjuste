---
id: mj-p5enraqy
slug: scroll-triggered-storytelling
name:
  zh: 滚动叙事
  en: Scrollytelling
type: ui-pattern
domains:
  - design/landing
definition:
  zh: 随页面滚动分章节推进故事的落地页
  en: A landing page that tells a story in chapters, advancing the narrative and visuals as the user scrolls.
checklist:
  - id: p1
    zh: 内容按故事顺序分为多个章节，以高潮行动号召收尾
    en: Content is split into narrative chapters in story order, ending in a climax CTA
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 滚动本身驱动叙事与视觉变化
    en: Scrolling itself drives the narrative and visual changes
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 以视差或固定/动画过渡标示章节切换
    en: Parallax or pinned/animated transitions mark chapter changes
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 每个章节有独特外观，强度逐步递增
    en: Each chapter has its own distinct look, building intensity
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 滚动进度指示器显示故事进行到哪里
    en: A scroll progress indicator shows position in the story
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: parallax-storytelling
    boundary:
      zh: 视差叙事是以分层视差为核心的视觉风格，而非按章节组织的转化流程
      en: Parallax Storytelling is a visual style built on layered parallax, not a chaptered conversion flow.
    src: ai-draft-claude-sonnet-5-5
  - term: scroll-reveal
    boundary:
      zh: 滚动显现只是元素滚动到视口时淡入，不含叙事章节结构
      en: Scroll Reveal only fades elements in as they enter the viewport, with no narrative chapter structure.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Storytelling-Driven
    lang: en
    src: ui-ux-pro-max
  - text: 滚动讲故事的网页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 边滚动边讲故事
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 章节式滚动落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 滚动播放剧情的页面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: scrollytelling landing page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: story that unfolds as you scroll
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: chaptered scroll page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Scroll-Triggered Storytelling
    lang: en
    src: ui-ux-pro-max
snippets:
  - text: 'Build a scroll-triggered storytelling landing page: order sections as intro hook, problem, journey, solution, climax CTA, with a distinct color per chapter, a progress indicator and mini CTAs at chapter ends. Keep content readable without motion and show final states under reduced motion.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 做一个滚动叙事（Scroll-Triggered Storytelling）落地页：按开场钩子、问题、历程、解决方案、高潮CTA排列章节，每章配色不同，带进度指示器和章末小CTA。无动效时内容仍可读，减少动态偏好下直接显示最终状态。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: ui-pattern/landing-coffee
    prompt: 'Build the landing page for a coffee brand that buys its beans from small farms as one self-contained HTML file with inline CSS and JavaScript. No external assets: draw images and video placeholders with CSS or inline SVG. Page structure and design: {{term}}. Reply with the HTML only.'
    output: html
    zh: 用一个自包含的 HTML 文件（可用 CSS 和 JavaScript）做直接从小农场采购咖啡豆的咖啡品牌的落地页，页面结构和设计：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
  text.checklist: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:landing/scroll-triggered-storytelling
---

Keywords: storytelling, scroll, narrative, story, immersive

### Section order

Intro hook > Chapter 1 (problem) > Chapter 2 (journey) > Chapter 3 (solution) > Climax CTA

### Primary CTA placement

End of each chapter (mini) + Final climax CTA

### Color strategy

Progressive reveal. Each chapter has distinct color. Building intensity.

### Recommended effects

ScrollTrigger animations, parallax layers, progressive disclosure, chapter transitions

### Conversion

Keep the narrative understandable without scroll-driven effects. Use progress indicator. Mobile: simplify animations. Keep DOM reading order complete; disable parallax and scroll-scrub under reduced motion. Pause scroll animation when offscreen or hidden and render each chapter in its final readable state under reduced motion.

### Implementation checklist

- Sections follow a narrative order: intro hook, problem, journey, solution, climax CTA
- Each chapter has a distinct color, building in intensity
- Scroll-driven effects such as ScrollTrigger animation, parallax and chapter transitions are used
- Mini CTAs at chapter ends plus a final climax CTA
- A progress indicator is shown
- Content stays readable without motion: full DOM order, final state under reduced motion
