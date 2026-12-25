---
id: mj-ackh3bks
slug: flat-design
name:
  zh: 扁平化设计
  en: Flat Design
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 去掉阴影和渐变，只用纯色和简单形状的二维风格
  en: A 2D visual style that uses solid colors, simple shapes and clean lines, with no shadows or gradients.
checklist:
  - id: p1
    zh: 表面为纯色填充，无渐变
    en: Surfaces are solid fills with no gradients
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 无投影、斜面或纹理营造的深度
    en: No drop shadows, bevels or textures creating depth
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 元素为简单几何形状，边缘干净
    en: Elements are simple geometric shapes and clean edges
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 严格二维；层级靠颜色、大小和字体，而非模拟深度
    en: Strictly two-dimensional; hierarchy comes from color, size and type, not simulated depth
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 图标简洁风格化，不模仿真实物体
    en: Icons are plain and stylized, not realistic imitations of objects
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 没有阴影的二维风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 纯色块简约风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 微软磁贴那种风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 无渐变界面风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: no shadow solid color UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: 2D minimalist style
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: flat UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Create a flat, 2D interface with bold colors, no shadows/gradients, clean lines, simple geometric shapes, icon-heavy, typography-focused, minimal ornamentation. Use 4-6 solid, bright colors in a limited palette with high saturation.
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 采用扁平化设计（Flat Design）：二维外观，使用4到6种高饱和纯色、简单形状、干净线条和图标，不要阴影和渐变。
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
upstream_key: ui-ux-pro-max:styles/flat-design
---

Keywords: 2D, minimalist, bold colors, no shadows, clean lines, simple shapes, typography-focused, modern, icon-heavy

### Effects & animation

No gradients/shadows, simple hover (color/opacity shift), fast loading, clean transitions (150-200ms ease), minimal icons

### Colors

Solid bright: Red, Orange, Blue, Green, limited palette (4-6 max)
Complementary colors, muted secondaries, high saturation, clean accents

### Best for

Web apps, mobile apps, cross-platform, startup MVPs, user-friendly, SaaS, dashboards, corporate

### Do not use for

Complex 3D, premium/luxury, artistic portfolios, immersive experiences, high-detail

### Era / origin

2010s Modern

### CSS

`box-shadow: none, background: solid color, border-radius: 0-4px, color: solid (no gradients), fill: solid, stroke: 1-2px, font: bold sans-serif, icons: simplified SVG`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- No shadows/gradients
- 4-6 solid colors max
- Clean lines consistent
- Simple shapes used
- Icon-heavy layout
- High saturation colors
- Fast loading verified
