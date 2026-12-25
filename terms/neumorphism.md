---
id: mj-hcg16d42
slug: neumorphism
name:
  zh: 新拟态
  en: Neumorphism
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 用明暗双阴影让元素像从底板凸起或凹陷的界面风格
  en: A soft UI style where monochromatic elements appear extruded from or pressed into the background using paired light and dark shadows.
checklist:
  - id: p1
    zh: 元素表面与背景同色，看起来是同一材质的一部分
    en: Element surface matches the background color, so it reads as part of the same material
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 相对两侧成对的亮、暗阴影，暗示单一光源
    en: Paired light and dark shadows on opposite sides imply a single light source
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 元素呈凸起或凹陷效果，而非悬浮
    en: Elements look extruded (raised) or pressed in (inset), not floating
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 低对比、边缘柔和，没有硬边框或明显轮廓
    en: Low-contrast, soft edges with no hard borders or strong outlines
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 激活或切换状态由凸起变为凹陷
    en: Active or toggled state flips from raised to inset
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: claymorphism
    boundary:
      zh: 粘土拟态像厚实的黏土玩具，边框粗、色彩更饱满
      en: Claymorphism looks like chunky clay toys with thick borders and fuller colors
    src: ai-draft-claude-sonnet-5-5
  - term: skeuomorphism
    boundary:
      zh: 拟物化模仿真实物体的材质和细节，而新拟态只做同色的明暗凸凹
      en: Skeuomorphism imitates real-object textures and detail; Neumorphism only uses same-color raised/pressed shading
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 软UI
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 凸起凹陷按钮风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 浮雕质感界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 柔和阴影拟物
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: soft UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: embossed button style
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: extruded soft shadow UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Create a neumorphic UI with soft 3D effects. Use light pastels, rounded corners (12-16px), subtle soft shadows (multiple layers), no hard lines, monochromatic color scheme with light/dark variations. Embossed/debossed effect on interactive elements.
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 使用新拟态（Neumorphism）：单色浅粉彩表面、12-16px 圆角，用一明一暗的柔和双阴影（如 -5px -5px 15px 与 5px 5px 15px）做出凸起或凹陷，并加入约150ms 的流畅按压动画。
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
upstream_key: ui-ux-pro-max:styles/neumorphism
---

Keywords: Soft UI, embossed, debossed, convex, concave, light source, subtle depth, rounded (12-16px), monochromatic

### Effects & animation

Soft box-shadow (multiple: -5px -5px 15px, 5px 5px 15px), smooth press (150ms), inner subtle shadow

### Colors

Light pastels: Soft Blue #C8E0F4, Soft Pink #F5E0E8, Soft Grey #E8E8E8
Tints/shades (±30%), gradient subtlety, color harmony

### Best for

Health/wellness apps, meditation platforms, fitness trackers, minimal interaction UIs

### Do not use for

Complex apps, critical accessibility, data-heavy dashboards, high-contrast required

### Era / origin

2020s Modern

### CSS

`border-radius: 12-16px, box-shadow: -5px -5px 15px rgba(0,0,0,0.1), 5px 5px 15px rgba(255,255,255,0.8), background: linear-gradient(145deg, color1, color2), transform: scale on press`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Rounded corners 12-16px consistent
- Multiple shadow layers (2-3)
- Pastel color verified
- Monochromatic palette checked
- Press animation smooth 150ms
