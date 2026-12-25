---
id: mj-6756c5bz
slug: hero-testimonials-cta
name:
  zh: 用户评价落地页
  en: Testimonial landing page
type: ui-pattern
domains:
  - design/landing
definition:
  zh: 英雄区后用用户评价轮播做背书再引导行动的页面
  en: A landing page flow of hero, problem, solution, and a testimonials carousel as social proof placed before the final call-to-action.
checklist:
  - id: p1
    zh: 首屏说明产品解决什么问题，并有行动按钮
    en: The hero states the problem the product solves and offers the call to action
    src: ai-draft-claude-opus-5-5
  - id: p2
    zh: 客户评价是页面的主要证据，用来证明产品有效
    en: Customer testimonials are the page's main evidence that the product works
    src: ai-draft-claude-opus-5-5
  - id: p3
    zh: 每条评价写明是谁说的：姓名和身份或公司，通常配头像
    en: 'Each testimonial says who said it: a name and a role or company, usually with a photo'
    src: ai-draft-claude-opus-5-5
  - id: p4
    zh: 评价放在最终的行动按钮之前
    en: The testimonials come right before the final call to action
    src: ai-draft-claude-opus-5-5
confusables:
  - term: hero-features-cta
    boundary:
      zh: 首屏＋功能＋行动号召落地页中间是功能特性卡片，不是用户评价
      en: Hero, features and CTA landing page uses feature cards in the middle rather than customer testimonials.
    src: ai-draft-claude-sonnet-5-5
  - term: product-review-ratings-focused
    boundary:
      zh: 评价主导落地页以产品评分和评论为页面主体，而非英雄区加评价轮播
      en: Review-led landing page makes ratings and reviews the page's core rather than one carousel section after the hero.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Social Proof-Focused
    lang: en
    src: ui-ux-pro-max
  - text: 首屏加客户评价页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 社会证明落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 好评轮播加按钮
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用户口碑落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: landing page with testimonials carousel
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: social proof landing page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: hero reviews and CTA
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Hero + Testimonials + CTA
    lang: en
    src: ui-ux-pro-max
snippets:
  - text: 'Use a Hero + Testimonials + CTA layout: hero, problem, solution, then a testimonials carousel with photo, name and role, followed by the CTA. The carousel needs prev/next and pause controls and must stop under reduced motion.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 Hero + Testimonials + CTA 布局（首屏＋用户评价＋行动）：英雄区、问题、方案，再是带头像、姓名、职位的评价轮播，最后是 CTA。轮播需有上下页和暂停控件，减少动效时停止。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: ui-pattern/landing-bookkeeping
    prompt: 'Build the landing page for an online bookkeeping service for freelancers as one self-contained HTML file with inline CSS and JavaScript. No external assets: draw images and video placeholders with CSS or inline SVG. Page structure and design: {{term}}. Reply with the HTML only.'
    output: html
    zh: 用一个自包含的 HTML 文件（可用 CSS 和 JavaScript）做面向自由职业者的在线记账服务的落地页，页面结构和设计：{{term}}。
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
upstream_key: ui-ux-pro-max:landing/hero-testimonials-cta
---

Keywords: hero, testimonials, social-proof, social-proof-focused, social proof focused, trust, reviews, cta, carousel accessibility, keyboard accessible carousel, pause auto rotation, reduced motion final state

### Section order

Hero > Problem statement > Solution overview > Testimonials carousel > CTA

### Primary CTA placement

Hero (sticky) + Post-testimonials

### Color strategy

Hero: Brand color. Testimonials: Light bg #F5F5F5. Quotes: Italic, muted color #666. CTA: Vibrant

### Recommended effects

Testimonial carousel slide animations, quote marks animations, avatar fade-in

### Conversion

Social proof before CTA. Use a concise set of verified testimonials with photo, name, and role. CTA after social proof. Provide previous/next and pause controls; stop rotation on focus, hover, and reduced motion; announce slide position. Previous/next buttons and keyboard controls must expose every slide without dragging.
