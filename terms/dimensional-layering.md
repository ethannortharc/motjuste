---
id: mj-50har0e8
slug: dimensional-layering
name:
  zh: 层叠维度（Dimensional Layering）
  en: Dimensional Layering
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 用层级、阴影和重叠营造出立体纵深感的界面风格
  en: A visual style that builds spatial depth in an interface using stacked layers, graded shadow elevation and intentional overlaps.
checklist:
  - id: p1
    zh: 界面由处于不同深度的多层表面堆叠而成
    en: Interface is built from distinct stacked surfaces at different depths
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 阴影随层级升高而加强，越高的层看起来越近
    en: Shadow strength grows with elevation, so higher layers look closer
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 元素有明显重叠，前后顺序清晰
    en: Elements visibly overlap, with clear front-to-back order
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 深度用于表达层级:重要或活动元素位于上层
    en: 'Depth conveys hierarchy: key or active items sit on top layers'
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 深度来自分层与阴影，而非平面边框或完整3D场景
    en: Depth comes from layering and shadow, not flat borders or full 3D scenes
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 悬浮卡片层叠风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 立体层次感界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 阴影分层风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 卡片浮起来的效果
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: layered depth UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: floating cards with shadows
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: elevation-based layout
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design with dimensional layering. Use: z-index depth (multiple layers), overlapping cards, elevation shadows (4 levels), floating elements, parallax depth, backdrop blur for hierarchy, spatial UI feel.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 采用层叠维度（Dimensional Layering）风格：定义清晰的 z-index 层级（约4级），用分级 box-shadow 表现高度，重叠要有意为之，层次分明，并在移动端保持纵深感。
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
upstream_key: ui-ux-pro-max:styles/dimensional-layering
---

Keywords: Depth, overlapping, z-index, layers, 3D, shadows, elevation, floating, cards, spatial hierarchy

### Effects & animation

z-index stacking, box-shadow elevation (4 levels), transform: translateZ(), backdrop-filter, parallax

### Colors

Neutral base (#FFFFFF, #F5F5F5, #E0E0E0) + brand accent for elevated elements
Shadow variations (sm/md/lg/xl), elevation colors, highlight colors for top layers

### Best for

Dashboards, card layouts, modals, navigation, product showcases, SaaS interfaces

### Do not use for

Print-style layouts, simple blogs, low-end devices, flat design requirements

### Era / origin

2020s Modern

### CSS

`z-index: 1-4 levels, box-shadow: elevation scale (sm/md/lg/xl), transform: translateZ(), backdrop-filter: blur(), position: relative for stacking, parallax on scroll`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Layers clearly defined
- Shadows show depth
- Overlaps intentional
- Hierarchy clear
- Performance optimized
- Mobile depth maintained
