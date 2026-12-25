---
id: mj-48cc0wwv
slug: video-first-hero
name:
  zh: 视频首屏（Video-First Hero）
  en: Video-First Hero
type: ui-pattern
domains:
  - design/landing
definition:
  zh: 用背景视频作为主视觉的落地页首屏
  en: A landing page hero that uses a background video as its main visual, with overlaid text and a call to action.
checklist:
  - id: p1
    zh: 首屏使用背景视频
    en: Hero uses a background video
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 遮罩足以保证文字对比度
    en: Overlay keeps text contrast sufficient
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 标题和行动按钮叠在视频上
    en: The headline and call to action sit on top of the video
    src: ai-draft-claude-opus-5-5
  - id: p4
    zh: 视频静音、循环、自动播放，并有可见的暂停按钮
    en: The video autoplays muted and loops, with a visible pause control
    src: ai-draft-claude-opus-5-5
  - id: p5
    zh: 减少动态时显示静态海报，保留信息和CTA
    en: Static poster shown under reduced motion, keeping message and CTA
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: hero-centric-design
    boundary:
      zh: 全屏首屏落地页的首屏主视觉可以是任意图片或插图，不一定是视频
      en: Full-screen hero landing page uses any full-bleed visual in the hero, not necessarily a background video
    src: ai-draft-claude-sonnet-5-5
  - term: product-demo-features
    boundary:
      zh: 产品演示落地页以演示视频或交互演示展示产品本身，而非氛围背景视频
      en: Product demo landing page centers on a video or interactive demo of the product itself, not an ambient background video
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 视频背景首屏
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 首页大视频背景
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 全屏视频横幅
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 视频banner
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: hero with background video
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: video banner landing page
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Build a Video-First Hero: a muted autoplay background video with a contrast-safe overlay, CTA over the video and again at the bottom, captions, a visible pause control, and a static poster for reduced motion.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 构建视频首屏（Video-First Hero）：静音自动播放的背景视频，配保证对比度的遮罩，CTA放在视频上并在底部重复，带字幕和可见暂停按钮，减少动态时显示静态海报。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: ui-pattern/landing-travel-media
    prompt: 'Build the landing page for an adventure travel company as one self-contained HTML file with inline CSS and JavaScript. Draw images with CSS or inline SVG. If you use video, point a <video> element at media/<name>.mp4; those files will be added later. Page structure and design: {{term}}. Reply with the HTML only.'
    output: html
    zh: 用一个自包含的 HTML 文件（可用 CSS 和 JavaScript）做一家探险旅行公司的落地页。图片用 CSS 或内联 SVG 画；如果用视频，用 <video> 元素指向 media/<文件名>.mp4，文件之后再放。页面结构和设计：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:landing/video-first-hero
---

Keywords: video, hero, media, visual, engaging

### Section order

Hero with video background > Key features overlay > Benefits section > CTA

### Primary CTA placement

Overlay on video (center/bottom) + Bottom section

### Color strategy

Use an overlay strong enough for text contrast. Brand accent for CTA. Light text only when the measured contrast passes.

### Recommended effects

Video autoplay muted, parallax scroll, text fade-in on scroll

### Conversion

Use video only when it demonstrates value better than static media. Add captions for accessibility. Compress video for performance. Provide captions and a visible pause control; use a static poster when reduced motion is requested. Pause video when offscreen or hidden; the reduced-motion poster must preserve the final message and CTA.
