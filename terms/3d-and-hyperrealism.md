---
id: mj-7cpe6gfr
slug: 3d-and-hyperrealism
name:
  zh: 超写实 3D 界面
  en: Hyperrealistic 3D UI
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 用三维模型和真实光影营造立体质感的视觉风格
  en: A visual style using 3D models, realistic lighting, shadows and textures to create deep, tactile, immersive interfaces.
checklist:
  - id: p1
    zh: 界面元素以具有真实纵深的3D对象或场景呈现，而非扁平图层
    en: Interface elements are rendered as 3D objects or scenes with real depth, not flat layers
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 光照符合物理逻辑，有方向性高光和投影
    en: Lighting is physically plausible, with directional highlights and cast shadows
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 表面呈现真实材质质感(金属、皮革、玻璃、木材)
    en: Surfaces show realistic material textures (metal, leather, glass, wood)
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 控件具有触感，看起来像真实物体
    en: Controls look tactile and physical, like real objects
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 导航或动效发生在空间中(镜头移动、景深变化)
    en: Navigation or motion happens in space (camera moves, depth shifts)
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: 3d-product-preview
    boundary:
      zh: 3D 商品预览是可旋转缩放的商品展示组件，不是整体视觉风格
      en: 3D Product Preview is a rotatable, zoomable product viewer component, not an overall visual style
    src: ai-draft-claude-sonnet-5-5
  - term: dimensional-layering
    boundary:
      zh: 层叠维度靠层叠和景深制造层次，不要求真实 3D 模型与写实光照
      en: Dimensional Layering builds depth through stacked layers, without requiring real 3D models or realistic lighting
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 逼真的3D页面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 真实质感立体风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 游戏感3D网页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 拟物立体风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: realistic 3D website style
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: photorealistic immersive UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: 3D & Hyperrealism
    lang: en
    src: ui-ux-pro-max
  - text: 3D 与超写实
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Build an immersive 3D interface using realistic textures, 3D models (Three.js/Babylon.js), complex shadows, realistic lighting, parallax scrolling (3-5 layers), physics-based motion. Include skeuomorphic elements with tactile detail.
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 采用 3D 与超写实（3D & Hyperrealism）风格：使用 WebGL/Three.js 和 3D 模型，配合真实光照与多层阴影、3-5 层视差，以及约 300-400ms 的流畅物理动画。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: visual-style/smart-home
    prompt: 'Build the control screen of a smart-home app with lights, a thermostat and a door lock as one self-contained HTML file with inline CSS and JavaScript. No external assets or libraries. Visual style: {{term}}. Reply with the HTML only.'
    output: html
    zh: 用一个自包含的 HTML 文件（可用 JavaScript）做智能家居应用的控制页（灯光、温控、门锁），视觉风格：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: ui-ux-pro-max:styles/3d-and-hyperrealism
---

Keywords: Depth, realistic textures, 3D models, spatial navigation, tactile, skeuomorphic elements, rich detail, immersive

### Effects & animation

WebGL/Three.js 3D, realistic shadows (layers), physics lighting, parallax (3-5 layers), smooth 3D (300-400ms)

### Colors

Deep Navy #001F3F, Forest Green #228B22, Burgundy #800020, Gold #FFD700, Silver #C0C0C0
Complex gradients (5-10 stops), realistic lighting, shadow variations (20-40% darker)

### Best for

Gaming, product showcase, immersive experiences, high-end e-commerce, architectural viz, VR/AR

### Do not use for

Low-end mobile, performance-limited, critical accessibility, data tables/forms

### Era / origin

2020s Modern

### CSS

`transform: translate3d, perspective: 1000px, WebGL canvas, Three.js/Babylon.js library, box-shadow: complex multi-layer, background: complex gradients, filter: drop-shadow()`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- WebGL/Three.js integrated
- 3D models loaded
- Parallax 3-5 layers
- Realistic lighting verified
- Complex shadows rendered
- Physics animation smooth 300-400ms
