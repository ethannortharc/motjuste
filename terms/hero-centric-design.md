---
id: mj-7kt9s48x
slug: hero-centric-design
name:
  zh: 全屏首屏落地页
  en: Full-screen hero landing page
type: ui-pattern
domains:
  - design/landing
definition:
  zh: 首屏大图大标题占主导、只有一个主行动按钮的落地页
  en: A landing page layout where a full-bleed hero with headline and visual dominates the first screen, driving one primary call to action.
checklist:
  - id: p1
    zh: 全幅首屏英雄区含标题和视觉图，占据初始视口
    en: Full-bleed hero with headline and visual dominates the initial viewport
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 英雄区文字精简，视觉冲击力强
    en: Hero text is minimal and the visual is high-impact
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 区块顺序：英雄区、单条价值主张、关键利益或证明、主 CTA
    en: Section order is hero, one value prop strip, key benefit or proof, then primary CTA
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 只有一个主 CTA，突出放在英雄区，并在固定导航中出现
    en: Only one primary CTA, placed prominently in the hero and repeated in a sticky nav
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 保留指向下方内容的提示；减少动效时使用静态英雄区
    en: A cue to the next content remains visible, and reduced motion gets a static hero
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: hero-testimonials-cta
    boundary:
      zh: 用户评价落地页在英雄区之后加入评价轮播作为社会证明，再放 CTA
      en: Testimonial landing page adds a testimonials carousel as social proof after the hero, before the CTA.
    src: ai-draft-claude-sonnet-5-5
  - term: funnel-3-step-conversion
    boundary:
      zh: 三步漏斗落地页按问题、方案、行动三步引导，重点不在首屏英雄区
      en: Funnel guides visitors through problem, solution and action steps rather than centering on the hero.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 首屏大图落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 大横幅主视觉页面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 首屏全屏大图设计
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Hero 优先页面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: big hero banner landing page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: hero-first layout
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: full-screen hero above the fold
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Hero-Centric Design
    lang: en
    src: ui-ux-pro-max
  - text: 英雄区主导设计
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a Hero-Centric Design: a full-bleed hero with a headline and high-impact visual dominates the first viewport, followed by one value prop strip, proof, and a single primary CTA (also in a sticky nav). Keep hero text minimal and use a static hero under reduced motion.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用英雄区主导设计（Hero-Centric Design）：全幅英雄区含标题和强视觉占据首屏，随后是一条价值主张、证明和唯一主 CTA（导航栏固定 CTA）。文字精简，减少动效时用静态英雄区。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: ui-pattern/landing-ebike
    prompt: 'Build the landing page for an electric bicycle brand as one self-contained HTML file with inline CSS and JavaScript. No external assets: draw images and video placeholders with CSS or inline SVG. Page structure and design: {{term}}. Reply with the HTML only.'
    output: html
    zh: 用一个自包含的 HTML 文件（可用 CSS 和 JavaScript）做一个电动自行车品牌的落地页，页面结构和设计：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
coined: true
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: ui-ux-pro-max:landing/hero-centric-design
---

Keywords: hero-centric, hero-centric design, hero-first, hero above fold

### Section order

Full-bleed Hero (headline + visual) > Single value prop strip > Key benefit or proof > Primary CTA

### Primary CTA placement

Hero dominant (center/bottom) + Sticky nav CTA

### Color strategy

Hero: High-impact visual. Minimal text. Verify CTA label text against the button fill at 4.5:1 minimum; use 7:1 only for an explicit AAA normal-text target.

### Recommended effects

Hero parallax or video, CTA pulse on scroll, minimal chrome

### Conversion

One primary CTA. Let the hero dominate the initial viewport without hiding the next content cue. Use a static hero and non-pulsing CTA when reduced motion is requested; provide video controls. Pause hero media offscreen/hidden and keep the final hero message and CTA static under reduced motion.
