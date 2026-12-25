---
id: mj-3cajsrvb
slug: glassmorphism
name:
  zh: 玻璃拟态
  en: Glassmorphism
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 半透明磨砂玻璃质感、背景模糊的界面风格
  en: A UI style using translucent, frosted-glass panels with blurred backgrounds, thin light borders and layered depth over vibrant backdrops.
checklist:
  - id: p1
    zh: 面板半透明磨砂，会模糊其后的内容
    en: Panels are translucent and frosted, blurring what lies behind them
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 鲜艳的背景透过面板可见
    en: Colorful backdrop shows through the panel
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 细而亮的边缘勾勒出玻璃般的面板轮廓
    en: Thin light edge highlights the panel outline like glass
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 层层叠放，体现深度与光源感
    en: Stacked layers imply depth and a light source
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 模糊作用于背景，而非仅是透明填充
    en: The blur is of the backdrop, not just a see-through fill
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: neumorphism
    boundary:
      zh: 新拟态用同色背景上的明暗投影做出凸起或凹陷，不依赖透明和背景模糊
      en: Neumorphism uses light and dark shadows on a same-color surface for raised or inset looks, without transparency or backdrop blur
    src: ai-draft-claude-sonnet-5-5
  - term: claymorphism
    boundary:
      zh: 黏土拟态是不透明、圆润、柔和立体的块面，不是透明磨砂
      en: Claymorphism uses opaque, rounded, soft 3D shapes rather than translucent frosted layers
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 毛玻璃效果
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 磨砂玻璃风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 半透明模糊卡片
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 苹果那种毛玻璃
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 背景模糊面板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: frosted glass UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: blurred translucent card
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Design a glassmorphic interface with frosted glass effect. Use backdrop blur (10-20px), translucent overlays (rgba 10-30% opacity), vibrant background colors, subtle borders, light source reflection, layered depth. Perfect for modern overlays and cards.
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 使用玻璃拟态（Glassmorphism）：半透明白色面板（不透明度 15–30%），backdrop-filter 模糊 10–20px，1px 浅色边框，层次分明，置于鲜艳背景上，文字对比度不低于 4.5:1。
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
upstream_key: ui-ux-pro-max:styles/glassmorphism
---

Keywords: Frosted glass, transparent, blurred background, layered, vibrant background, light source, depth, multi-layer

### Effects & animation

Backdrop blur (10-20px), subtle border (1px solid rgba white 0.2), light reflection, Z-depth

### Colors

- Translucent white: rgba(255,255,255,0.1-0.3)
- Vibrant: Electric Blue #0080FF, Neon Purple #8B00FF, Vivid Pink #FF1493, Teal #20B2AA

### Best for

Modern SaaS, financial dashboards, high-end corporate, lifestyle apps, modal overlays, navigation

### Do not use for

Low-contrast backgrounds, critical accessibility, performance-limited, dark text on dark

### Era / origin

2020s Modern

### CSS

`backdrop-filter: blur(15px), background: rgba(255, 255, 255, 0.15), border: 1px solid rgba(255,255,255,0.2), -webkit-backdrop-filter: blur(15px), z-index layering for depth`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Backdrop-filter blur 10-20px
- Translucent white 15-30% opacity
- Subtle border 1px light
- Vibrant background verified
- Text contrast 4.5:1 checked
