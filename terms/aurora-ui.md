---
id: mj-30kgad56
slug: aurora-ui
name:
  zh: 极光 UI（Aurora UI）
  en: Aurora UI
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 用流动渐变营造北极光般氛围的视觉风格
  en: An interface style that uses soft, flowing colour gradients to create a glowing, atmospheric look like the polar lights.
checklist:
  - id: p1
    zh: 大面积柔和的网格状渐变占据背景
    en: Large soft mesh-like gradients dominate the background
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 多种色相平滑融合，无硬边或色阶断层
    en: Several hues blend smoothly with no hard stops or edges
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 色彩令人联想北极光:发光、通透、有氛围感
    en: 'Colors evoke the Northern Lights: luminous, glowing, atmospheric'
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 渐变色团缓慢漂移或变形
    en: Gradient blobs drift or morph slowly
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 渐变是抽象色场，不依附于物体或照片
    en: Gradients are abstract color fields, not tied to objects or photos
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: gradient-mesh-aurora-evolved
    boundary:
      zh: 网格渐变是极光渐变的进阶演化版本，而非原始的极光风格
      en: Mesh gradient is a later evolution of the aurora gradient look, not the base style.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 北极光渐变背景
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 流动彩色渐变风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 弥散渐变背景
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 极光风格界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: northern lights gradient background
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: flowing mesh gradient UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Create a vibrant gradient interface inspired by Northern Lights with mesh gradients, smooth color blends, flowing animations. Use complementary color pairs (blue-orange, purple-yellow), flowing background gradients, subtle continuous animations (8-12s loops), iridescent effects.
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 采用极光UI（Aurora UI）风格：使用大面积流动的网格渐变与互补色，颜色平滑过渡，并以8到12秒的循环缓慢动画。虹彩效果要克制，并检查文字对比度。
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
upstream_key: ui-ux-pro-max:styles/aurora-ui
---

Keywords: Vibrant gradients, smooth blend, Northern Lights effect, mesh gradient, luminous, atmospheric, abstract

### Effects & animation

Large flowing CSS/SVG gradients, subtle 8-12s animations, depth via color layering, smooth morph

### Colors

Complementary: Blue-Orange, Purple-Yellow, Electric Blue #0080FF, Magenta #FF1493, Cyan #00FFFF
Smooth transitions (Blue→Purple→Pink→Teal), iridescent effects, blend modes (screen, multiply)

### Best for

Modern SaaS, creative agencies, branding, music platforms, lifestyle, premium products, hero sections

### Do not use for

Data-heavy dashboards, critical accessibility, content-heavy where distraction issues

### Era / origin

2020s Modern

### CSS

`background: conic-gradient or radial-gradient with multiple stops, animation: @keyframes gradient (8-12s), background-size: 200% 200%, filter: saturate(1.2), blend-mode: screen or multiply`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Mesh/flowing gradients applied
- 8-12s animation loop
- Complementary colors used
- Smooth color transitions
- Iridescent effect subtle
- Text contrast verified
