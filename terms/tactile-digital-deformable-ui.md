---
id: mj-1z491jw2
slug: tactile-digital-deformable-ui
name:
  zh: 触感数字风／可形变界面
  en: Tactile Digital / Deformable UI
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 按压会挤压变形再弹回的果冻、金属质感界面
  en: A playful interface style where glossy, jelly-like or chrome elements squish on press and spring back, giving physical tactile feedback.
checklist:
  - id: p1
    zh: 元素呈光泽果冻、黏土或铬金属质感
    en: Elements look like glossy jelly, clay or chrome material
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 按压时元素形状明显被挤压变形
    en: Pressing visibly squashes or deforms the element's shape
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 松开后元素带回弹或过冲地恢复原状
    en: Element springs back with overshoot or bounce after release
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 高光与反光随形变而变化
    en: Highlights and reflections shift with the deformation
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 反馈具有物理感与趣味，像捏软物体
    en: Feedback feels physical and playful, like squeezing a soft object
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: spatial-ui-visionos
    boundary:
      zh: 空间界面是半透明玻璃、悬浮分层、凝视交互，而非挤压回弹
      en: Spatial UI is translucent glass with floating depth layers and gaze hover, not squish-and-bounce.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 果冻按钮风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 软糖质感界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 捏一下会变形的按钮
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 黏土金属质感UI
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: jelly buttons UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: squishy bouncy interface
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: clay and chrome UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design a tactile deformable interface. Use: jelly/squishy buttons, press deformation effect, bounce-back animations, chrome/clay materials, spring physics, haptic-like feedback, material response, 3D depth on interaction.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 采用触感数字风／可形变界面（Tactile Digital / Deformable UI）：果冻或金属质感元素，按压时挤压缩放（约0.95），以弹簧物理回弹，并支持减少动效设置。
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
upstream_key: ui-ux-pro-max:styles/tactile-digital-deformable-ui
---

Keywords: Jelly buttons, chrome, clay, squishy, deformable, bouncy, physical, tactile feedback, press response

### Effects & animation

Press deformation (scale + squish), bounce-back (cubic-bezier), material response, haptic-like feedback, spring physics

### Colors

Gradient metallics, Chrome Silver #C0C0C0, Jelly Pink #FF9ECD, Soft Blue #87CEEB
Glossy highlights, shadow depth, reflection effects, material-specific colors

### Best for

Modern mobile apps, playful brands, entertainment, gaming UI, consumer products, interactive demos

### Do not use for

Enterprise software, data dashboards, accessibility-critical, professional tools

### Era / origin

2025+ Tactile Era

### CSS

`transform: scale(0.95) on active, animation: bounce (cubic-bezier(0.34, 1.56, 0.64, 1)), box-shadow: inset for press, filter: brightness on press, spring physics (react-spring/framer-motion)`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Press effect visible
- Bounce-back smooth
- Material feels tactile
- Spring physics tuned
- Mobile touch responsive
- Reduced motion option
