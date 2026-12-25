---
id: mj-2ta6a8ye
slug: minimalist-monochrome
name:
  zh: 极简黑白风格
  en: Minimalist Monochrome
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 纯黑白、零圆角、无阴影的锐利编辑风
  en: A stark black-and-white editorial style with zero border radius, no shadows, hard edges and instant tap inversion.
checklist:
  - id: p1
    zh: 配色严格限于黑白(及中性灰),没有强调色相
    en: Palette is strictly black and white (plus neutral grays), no accent hues
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 所有边角均为直角，没有圆角元素
    en: All corners are square, with no rounded elements
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 完全扁平:没有阴影、渐变或景深效果
    en: 'Completely flat: no shadows, gradients or depth effects'
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 激活状态即时反色(黑白互换),无过渡动画
    en: Active states invert instantly (black to white) with no transition
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 编辑出版气质:大号(常为衬线)字体，以粗线分隔区块
    en: 'Editorial feel: large, often serif typography and heavy rules dividing sections'
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: minimalism-and-swiss-style
    boundary:
      zh: 瑞士风格极简主义允许中性色和强调色，重网格而非零圆角黑白
      en: Swiss-style minimalism allows neutrals and an accent and centers on grids, not strict zero-radius black and white.
    src: ai-draft-claude-sonnet-5-5
  - term: exaggerated-minimalism
    boundary:
      zh: 夸张极简主义强调超大字体和极端留白，不强制零圆角与即时反色
      en: Exaggerated Minimalism stresses oversized type and extreme white space, without mandating zero radius or tap inversion.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 纯黑白零圆角风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 黑白杂志风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 硬朗黑白极简
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 零圆角无阴影风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: black and white zero radius style
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: brutalist editorial monochrome
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Design a Minimalist Monochrome mobile interface using monochrome, black white, editorial, austere, typographic, sharp, zero radius, high contrast. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 采用极简黑白风格（Minimalist Monochrome）：纯黑白、所有元素 0px 圆角、无阴影、点击即时反色无过渡、4px 黑色分隔线、h-14 触控目标，以及撑满屏幕宽度的文字主视觉。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  broader:
    - minimalism-and-swiss-style
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:styles/minimalist-monochrome
---

Keywords: monochrome, black white, editorial, austere, typographic, sharp, zero radius, high contrast, brutalist, pocket editorial, serif, mechanical

### Effects & animation

Instant inversion active state (tap → bg-black text-white, zero transition-none), no shadows (strictly 2D), full-bleed horizontal rules (4px black section dividers), subtle paper noise texture (opacity: 0.03), slide-in page transitions with hard edge

### Colors

- Pure Black #000000, Pure White #FFFFFF
- Muted #F5F5F5, Dark Gray #525252, Border Light #E5E5E5

### Best for

Luxury fashion e-commerce mobile, editorial publications, high-end portfolio apps, experimental/avant-garde brands, digital exhibitions

### Do not use for

Entertainment, colorful brands, friendly consumer apps, anything requiring visual warmth or gradient

### Era / origin

2020s Editorial Mobile

### CSS

`border-radius: 0px (ALL elements including modals), box-shadow: none, active:bg-black active:text-white transition-none, border-b-4 border-black (section dividers), divide-y divide-black (lists), font-family: Playfair Display (headers) + Source Serif 4 (body) + JetBrains Mono (labels), background-image: noise SVG opacity-[0.03]`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- 0px border-radius on ALL elements
- No shadows anywhere
- Instant inversion on every tap (transition-none)
- 4px black line separates hero from content
- Safe area respected (pt-safe pb-safe)
- h-14 touch targets
- Sticky section headers with border-b
- Typography hero: word spans full screen width
