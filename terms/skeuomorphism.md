---
id: mj-40ecexf8
slug: skeuomorphism
name:
  zh: 拟物化
  en: Skeuomorphism
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 用真实材质、光影模仿现实物品的界面风格
  en: An interface style that imitates real-world objects with realistic textures, lighting and shadows to make digital elements familiar.
checklist:
  - id: p1
    zh: 控件模仿可辨识的现实物体(旋钮、皮革、纸张、金属、木头)
    en: Controls mimic identifiable real-world objects (knobs, leather, paper, metal, wood)
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 表面具有真实材质纹理，而非纯色平面
    en: Surfaces show realistic material textures, not flat color
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 光照一致，高光与多层阴影暗示光源
    en: Lighting is consistent, with highlights and layered shadows implying a light source
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 元素呈现凸起、凹陷或浮雕的立体感
    en: Elements look raised, inset or embossed in three dimensions
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 交互模仿物理行为，如按钮下压、开关拨动
    en: Interactions mimic physical behavior, such as buttons depressing or switches flipping
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: neumorphism
    boundary:
      zh: 新拟态是单色、柔和的凸起或凹陷效果，不模仿具体的真实材质
      en: Neumorphism uses soft monochrome extruded or pressed shapes without imitating specific real materials
    src: ai-draft-claude-sonnet-5-5
  - term: claymorphism
    boundary:
      zh: 黏土拟态是圆润厚实的玩具感 3D 风格，用粉彩色，而非写实材质
      en: Claymorphism is a chunky, toy-like pastel 3D style rather than realistic material rendering
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 仿真实物界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 老 iOS 那种质感
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 皮革木纹界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 立体写实风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: realistic textured UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: old iOS leather and wood look
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: real-world metaphor design
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Design a realistic, textured interface with 3D depth, real-world metaphors (leather, wood, metal), complex gradients (8-12 stops), realistic shadows, grain/texture overlays, tactile press animations. Perfect for premium/luxury products.
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 采用拟物化（Skeuomorphism）风格：逼真的材质纹理，8–12 个色标的复杂渐变，多层阴影，并叠加噪点或颗粒纹理。深度感强，按压动画流畅，约 300–500 毫秒。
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
upstream_key: ui-ux-pro-max:styles/skeuomorphism
---

Keywords: Realistic, texture, depth, 3D appearance, real-world metaphors, shadows, gradients, tactile, detailed, material

### Effects & animation

Realistic shadows (layers), depth (perspective), texture details (noise, grain), realistic animations (300-500ms)

### Colors

Rich realistic: wood, leather, metal colors, detailed gradients (8-12 stops), metallic effects
Realistic lighting gradients, shadow variations (30-50% darker), texture overlays, material colors

### Best for

Legacy apps, gaming, immersive storytelling, premium products, luxury, realistic simulations, education

### Do not use for

Modern enterprise, critical accessibility, low-performance, web (use Flat/Modern)

### Era / origin

2007-2012 iOS

### CSS

`background: complex gradient (8-12 stops), box-shadow: realistic multi-layer, background-image: texture overlay (noise, grain), filter: drop-shadow, transform: scale on press (300-500ms)`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Realistic textures applied
- Complex gradients 8-12 stops
- Multi-layer shadows
- Texture overlays present
- Tactile animations smooth
- Depth effect pronounced
