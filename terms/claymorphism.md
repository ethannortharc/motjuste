---
id: mj-tqx9678b
slug: claymorphism
name:
  zh: 粘土拟态
  en: Claymorphism
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 圆润厚实、像黏土玩具的柔和3D界面风格
  en: A soft, chunky, toy-like 3D UI style with thick borders, rounded corners, pastel colors and double inner and outer shadows.
checklist:
  - id: p1
    zh: 元素看起来像柔软、鼓胀的黏土或玩具，体积厚实
    en: Elements look like soft, inflated clay or toy objects with chunky volume
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每个元素同时有内侧高光/阴影与外侧投影
    en: Each element combines an inner highlight/shade with an outer drop shadow
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 圆角很大、轮廓粗厚，区别于扁平或玻璃风格
    en: Corners are very rounded and outlines are thick, unlike flat or glass styles
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 配色为糖果般的粉彩，背景偏浅
    en: Palette is pastel and candy-like on a light background
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 按压反馈柔软有弹性，整体俏皮
    en: Press states feel squishy and bouncy, giving a playful tone
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: neumorphism
    boundary:
      zh: 新拟态是与背景同色、浅浮雕式凸凹，没有粗边框和糖果色
      en: Neumorphism uses same-color-as-background soft emboss/deboss, without thick borders or candy pastels
    src: ai-draft-claude-sonnet-5-5
  - term: glassmorphism
    boundary:
      zh: 玻璃拟态是半透明磨砂玻璃面板，不是不透明的厚实黏土质感
      en: Glassmorphism uses translucent frosted panels, not opaque chunky clay surfaces
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 黏土风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 橡皮泥风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 软萌3D界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 充气玩具质感
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 胖乎乎的按钮风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: clay style UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: soft 3D toy-like UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: puffy inflated UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Design a playful, toy-like interface with soft 3D, chunky elements, bubbly aesthetic, rounded edges (16-24px), thick borders (3-4px), double shadows (inner + outer), pastel colors, smooth animations. Perfect for children's apps and creative tools.
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 使用粘土拟态（Claymorphism）：柔和厚实的3D元素，圆角 16-24px，边框 3-4px，内外双层阴影，配粉彩色。加入柔和的弹跳动画，营造俏皮感。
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
upstream_key: ui-ux-pro-max:styles/claymorphism
---

Keywords: Soft 3D, chunky, playful, toy-like, bubbly, thick borders (3-4px), double shadows, rounded (16-24px)

### Effects & animation

Inner+outer shadows (subtle, no hard lines), soft press (200ms ease-out), fluffy elements, smooth transitions

### Colors

Pastel: Soft Peach #FDBCB4, Baby Blue #ADD8E6, Mint #98FF98, Lilac #E6E6FA, light BG
Soft gradients (pastel-to-pastel), light/dark variations (20-30%), gradient subtle

### Best for

Educational apps, children's apps, SaaS platforms, creative tools, fun-focused, onboarding, casual games

### Do not use for

Formal corporate, professional services, data-critical, serious/medical, legal apps, finance

### Era / origin

2020s Modern

### CSS

`border-radius: 16-24px, border: 3-4px solid, box-shadow: inset -2px -2px 8px, 4px 4px 8px, background: pastel-gradient, animation: soft bounce (cubic-bezier 0.34, 1.56)`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Border-radius 16-24px
- Thick borders 3-4px
- Double shadows (inner+outer)
- Pastel colors used
- Soft bounce animations
- Playful interactions
