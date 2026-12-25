---
id: mj-7zt3ft6f
slug: bento-grid-showcase
name:
  zh: 便当格功能区
  en: Bento grid feature section
type: ui-pattern
domains:
  - design/landing
definition:
  zh: 用大小不一的卡片格展示产品功能的落地页版块
  en: A landing page section that presents key product features in a modular bento grid of differently sized cards.
checklist:
  - id: p1
    zh: 功能以大小不一的圆角卡片网格排布
    en: Features are laid out in a grid of rounded cards of different sizes
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 卡片紧密拼合、间距一致，如便当盒分格
    en: Cards tile tightly with consistent gaps, like bento box compartments
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每张卡片只承载一个功能或卖点
    en: Each card carries one feature or value prop
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 较大的卡片对应更重要的功能
    en: Larger cards signal the more important features
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 卡片可含图像、图标或视频，而不仅是文字
    en: Cards may hold visuals, icons or video, not just text
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: bento-grid
    boundary:
      zh: 便当网格是通用的布局形式；便当格功能区是落地页上用它来介绍功能的一段
      en: Bento grid is the generic layout; a bento grid feature section is the part of a landing page that presents features with it.
    src: ai-draft-claude-sonnet-5-5
  - term: card-grid
    boundary:
      zh: 卡片网格卡片大小相同、行列对齐
      en: Card grid uses same-size cards in aligned rows and columns.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 苹果发布会那种格子
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 大小不一的功能卡片
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 便当盒布局
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 功能卡片拼图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: apple-style feature grid
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: grid of different sized feature cards
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: modular feature showcase
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Bento Grid Showcase
    lang: en
    src: ui-ux-pro-max
  - text: 便当格功能展示
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Create a Bento Grid Showcase: a modular grid of differently sized cards, each with one feature, light #F5F5F7 or glass backgrounds and vibrant icons. Keep cards usable without hover, stack on mobile, and suppress tilt/stagger/video motion under reduced motion.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: '做一个便当格功能展示（Bento Grid Showcase）：大小不一的模块化卡片，每张一个功能，背景用浅灰 #F5F5F7 或玻璃质感，图标色彩鲜明。无悬停也可用，移动端堆叠，减少动效时关闭倾斜、错落和视频动画。'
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
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
  text.checklist: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:landing/bento-grid-showcase
---

Keywords: bento, grid, features, modular, apple-style, showcase, feature-rich showcase

### Section order

Hero > Bento Grid (Key Features) > Detail Cards > Tech Specs > CTA

### Primary CTA placement

Floating Action Button or Bottom of Grid

### Color strategy

Card backgrounds: #F5F5F7 or Glass. Icons: Vibrant brand colors. Text: Dark.

### Recommended effects

Hover card scale (1.02), video inside cards, tilt effect, staggered reveal

### Conversion

Scannable value props. High information density without clutter. Mobile stack. Keep cards usable without hover and suppress tilt/stagger/video motion under reduced motion. Pause card media offscreen/hidden and render cards in their final readable state under reduced motion.

### Implementation checklist

- Section order runs hero, bento grid of key features, detail cards, tech specs, CTA
- Cards are modular and differently sized, one value prop each
- Card backgrounds are light grey (#F5F5F7) or glass, with vibrant icons and dark text
- Cards are usable without hover and stack on mobile
- Reduced motion suppresses tilt, stagger and video motion, showing final readable state
