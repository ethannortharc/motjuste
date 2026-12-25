---
id: mj-mcgchwx8
slug: 3d-product-preview
name:
  zh: 3D 商品预览
  en: 3D Product Preview
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 可拖动旋转、缩放的商品三维展示
  en: An interactive 3D model of a product that users can rotate, zoom, recolor and often place in AR.
checklist:
  - id: p1
    zh: 以可交互的3D模型展示单个产品，而非静态图集
    en: Shows a single product as an interactive 3D model, not a static photo set
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 用户可围绕轴心自由旋转模型(拖拽或环绕)
    en: User can freely rotate the model around its axes (drag or orbit)
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 用户可放大查看细节
    en: User can zoom in to inspect detail
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 可在同一模型上切换颜色或材质
    en: Colors or materials can be swapped on the same model
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 提供将模型置于真实环境中的AR预览
    en: Offers placing the model in the real environment via AR
    src: ai-draft-claude-sonnet-5-5
  - id: p6
    zh: 背景中性，配柔和阴影或倒影以突出产品
    en: Background is neutral with soft shadow or reflection so the product stands out
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: interactive-3d-configurator
    boundary:
      zh: 3D 产品配置器侧重让用户自定义组合配置，而非仅查看
      en: 3D product configurator focuses on letting users customize and combine options, not just view the product
    src: ai-draft-claude-sonnet-5-5
  - term: 3d-and-hyperrealism
    boundary:
      zh: 超写实 3D 界面是整体写实立体视觉风格，不是单一商品查看器
      en: Hyperrealistic 3D UI is an overall realistic 3D visual style, not a single product viewer
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 360度商品展示
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 可旋转的商品模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 拖着转的产品图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 商品AR预览
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 360 product view
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: rotatable 3D product viewer
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design a 3D product preview interface. Use: 360° rotation, drag-to-spin, pinch-to-zoom, AR preview button, material/color switcher, hotspot annotations, orbit controls, product configurator, smooth rendering.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 实现 3D 商品预览（3D Product Preview）：模型加载快，支持流畅拖动旋转、双指/滚轮缩放、颜色切换、可用的 AR 按钮，并适配移动端触控。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: visual-style/watch
    prompt: 'Build the product page of an online watch shop, for one wristwatch as one self-contained HTML file with inline CSS and JavaScript. No external assets or libraries. Product presentation: {{term}}. Reply with the HTML only.'
    output: html
    zh: 用一个自包含的 HTML 文件（可用 JavaScript）做网上表店里一块手表的商品页，商品展示方式：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:styles/3d-product-preview
---

Keywords: 360 product view, rotatable, zoomable, touch-to-spin, AR preview, product configurator, interactive 3D model

### Effects & animation

Drag-to-rotate, pinch-to-zoom, spin animation, AR placement, material switching, smooth orbit controls

### Colors

Product-dependent, neutral backgrounds: Soft Grey #E8E8E8, Pure White #FFFFFF
Shadow gradients, reflection planes, environment lighting colors, accent highlights

### Best for

E-commerce, furniture, fashion, automotive, electronics, jewelry, product configurators

### Do not use for

Content-heavy sites, blogs, dashboards, low-bandwidth, accessibility-critical

### Era / origin

2025+ E-commerce 3D

### CSS

`Three.js or model-viewer, OrbitControls, touch events for rotation, WebXR for AR, canvas with WebGL, loading placeholder, LOD for performance, environment lighting`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- 3D model loads fast
- Rotation smooth
- Zoom works (pinch/scroll)
- AR button functional
- Colors switchable
- Mobile touch works
