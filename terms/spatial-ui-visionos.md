---
id: mj-razqqz9j
slug: spatial-ui-visionos
name:
  zh: 空间界面（Spatial UI / visionOS 风格）
  en: Spatial UI (VisionOS)
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 半透明毛玻璃面板悬浮、有层次的苹果空间界面风格
  en: A translucent, glass-like interface style with floating depth layers and gaze-driven hover effects, inspired by Apple's visionOS.
checklist:
  - id: p1
    zh: 面板为半透明磨砂玻璃，可透出背景
    en: Panels are translucent frosted glass that lets the background show through
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 窗口分层悬浮，有明显的深度间隔和柔和阴影
    en: Windows float in layers with visible depth separation and soft shadows
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 元素对注视或悬停有高亮或轻微缩放反馈
    en: Elements respond to gaze or pointer hover with highlight or subtle scale
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 光照与高光随环境或移动动态变化
    en: Lighting and highlights adapt to surroundings or movement
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 布局适合三维空间，而非平面页面
    en: Layout feels designed for a 3D environment, not a flat page
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: dimensional-layering
    boundary:
      zh: 维度分层用层叠、渐变阴影营造深度，不一定是半透明玻璃或注视悬停
      en: Dimensional Layering builds depth with stacked layers and graded shadows, not necessarily translucent glass or gaze-hover effects
    src: ai-draft-claude-sonnet-5-5
  - term: 3d-and-hyperrealism
    boundary:
      zh: 3D 与超写实使用三维模型和真实光影纹理，而非半透明玻璃面板
      en: Hyperrealistic 3D UI uses 3D models and realistic lighting and textures, not translucent glass panels
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Spatial UI
    lang: en
    src: ui-ux-pro-max
  - text: 苹果头显那种界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 悬浮毛玻璃界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Vision Pro 风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 半透明悬浮面板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Vision Pro style UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: floating frosted glass interface
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: visionOS glass look
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design a VisionOS-style spatial interface. Use: frosted glass panels, depth layers, translucent backgrounds (15-30% opacity), vibrant colors for active states, gaze-hover effects, floating windows, immersive feel.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 使用空间界面（Spatial UI / visionOS）风格：磨砂半透明玻璃面板（背景模糊、约20%白色），层次清晰并配柔和深阴影，有悬浮感、悬停/聚焦缩放效果，激活状态用鲜明色彩，同时保证文字对比度。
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
upstream_key: ui-ux-pro-max:styles/spatial-ui-visionos
---

Keywords: Glass, depth, immersion, spatial, translucent, gaze, gesture, apple, vision-pro

### Effects & animation

Parallax depth, dynamic lighting response, gaze-hover effects, smooth scale on focus

### Colors

- Frosted Glass #FFFFFF (15-30% opacity), System White
- Vibrant system colors for active states, deep shadows for depth

### Best for

Spatial computing apps, VR/AR interfaces, immersive media, futuristic dashboards

### Do not use for

Text-heavy documents, high-contrast requirements, non-3D capable devices

### Era / origin

2024 Spatial Era

### CSS

`backdrop-filter: blur(40px) saturate(180%), background: rgba(255,255,255,0.2), border-radius: 24px, box-shadow: 0 8px 32px rgba(0,0,0,0.1), transform: scale on focus, depth via shadows`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Glass effect visible
- Depth layers clear
- Hover states defined
- Colors vibrant on active
- Floating feel achieved
- Contrast maintained
