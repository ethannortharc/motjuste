---
id: mj-kd3225a7
slug: hero-features-cta
name:
  zh: 首屏＋功能＋行动号召落地页
  en: Hero, features and CTA landing page
type: ui-pattern
domains:
  - design/landing
definition:
  zh: 英雄区、三到五个特性、结尾行动区的落地页
  en: A landing page flow of a hero, a value proposition, three to five key features, and a closing call-to-action section.
checklist:
  - id: p1
    zh: 顺序：英雄区、价值主张、3-5 个核心特性、CTA 区、页脚
    en: Section order is hero, value prop, 3-5 key features, CTA section, footer
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 英雄区有标题和图片，使用品牌主色或鲜明色
    en: Hero has a headline and image in a brand primary or vibrant color
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: '特性以卡片呈现，浅色背景如 #FAFAFA'
    en: 'Features appear as cards on a light background such as #FAFAFA'
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: CTA 出现在英雄区（固定）和底部，使用对比强调色
    en: CTA appears in the hero (sticky) and again at the bottom in a contrasting accent color
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: CTA 文字对比度至少 4.5:1，减少动效时关闭视差
    en: CTA label contrast is at least 4.5:1 and hero parallax is disabled under reduced motion
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: hero-testimonials-cta
    boundary:
      zh: 用户评价落地页中间放的是用户评价，而非功能特性卡片
      en: Testimonial landing page puts customer testimonials in the middle instead of feature cards.
    src: ai-draft-claude-sonnet-5-5
  - term: feature-rich-showcase
    boundary:
      zh: 功能网格落地页以 4-6 张特性卡片网格为主体，不以英雄区为核心
      en: Feature grid landing page centers on a grid of 4-6 feature cards rather than on the hero.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 首屏加卖点再按钮
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 经典产品落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 三段式官网首页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 大图卖点加行动按钮
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: hero features and call to action layout
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: classic SaaS landing page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: hero then feature cards then CTA
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Hero + Features + CTA
    lang: en
    src: ui-ux-pro-max
snippets:
  - text: 'Build a Hero + Features + CTA page: hero with headline and image, a value proposition, 3-5 feature cards, then a closing CTA section in a contrasting accent color. Keep the CTA sticky in the hero, with 4.5:1 label contrast.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 构建 Hero + Features + CTA 页面：带标题和图片的英雄区、价值主张、3-5 张特性卡片，最后是对比强调色的 CTA 区。英雄区 CTA 固定，按钮文字对比度不低于 4.5:1。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
coined: true
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: ui-ux-pro-max:landing/hero-features-cta
---

Keywords: hero, hero-centric, hero-centric design, features, feature-rich, feature-rich showcase, cta, call-to-action

### Section order

Hero with headline/image > Value prop > Key features (3-5) > CTA section > Footer

### Primary CTA placement

Hero (sticky) + Bottom

### Color strategy

Hero: Brand primary or vibrant. Features: Card bg #FAFAFA. CTA: Contrasting accent color

### Recommended effects

Hero parallax, feature card hover lift, CTA glow on hover

### Conversion

Deep CTA placement. For CTA label text, verify at least 4.5:1 against the button fill; use 7:1 only when the product explicitly targets AAA normal-text contrast. Keep focus and component boundaries independently visible. Disable hero parallax under reduced motion and render its static final state.
