---
id: mj-sdhkpz87
slug: bauhaus
name:
  zh: 包豪斯风格网页设计
  en: Bauhaus-inspired web design
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 几何形状、三原色色块与硬阴影的粗犷功能主义风格
  en: A bold web design style of geometric shapes, flat primary colours and heavy outlines, drawing on an early twentieth-century German design school.
checklist:
  - id: p1
    zh: 由圆形、方形、三角形等基本几何形构成
    en: 'Built from basic geometric shapes: circle, square, triangle'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 在米白底与黑色上使用平涂的红、蓝、黄三原色块
    en: Flat primary red, blue and yellow blocks on off-white with black
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 粗黑轮廓和无模糊的硬偏移阴影
    en: Thick black outlines and hard offset shadows with no blur
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 海报式粗体大写无衬线标题
    en: Heavy uppercase sans-serif headlines in poster style
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 交互即时而机械，像按下实体按钮
    en: Interactions are instant and mechanical, like a pressed button
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 红黄蓝几何海报风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 硬阴影粗黑边风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 三原色构成主义风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: primary color geometric style
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: hard shadow poster style
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: constructivist bold UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Bauhaus
    lang: en
    src: ui-ux-pro-max
  - text: 包豪斯
    lang: zh
    src: ui-ux-pro-max
snippets:
  - text: Design a Bauhaus mobile interface using bauhaus, geometric, constructivist, primary colors, hard shadow, bold, tactile, functional. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 采用包豪斯（Bauhaus）风格：仅用几何形状，在米白背景上使用红/蓝/黄三原色色块，2px 黑边框，4px 硬偏移阴影，即时的机械按压状态，以及大写粗体标题。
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
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: ui-ux-pro-max:styles/bauhaus
---

Keywords: bauhaus, geometric, constructivist, primary colors, hard shadow, bold, tactile, functional, poster, mechanical, architectural

### Effects & animation

Hard offset shadows (4px 4px 0px black), mechanical press active:translate, no smooth hover — instant 0ms transitions, dot grid pattern on sections, slide-over transitions

### Colors

Primary Red #D02020, Primary Blue #1040C0, Primary Yellow #F0C020
Background #F0F0F0 (Off-white), Foreground #121212 (Stark Black), Muted #E0E0E0

### Best for

Mobile-first apps needing high personality, onboarding flows, branding-forward product screens, artisan/design brands, editorial mobile experiences

### Do not use for

Enterprise dashboards, accessibility-critical contexts (requires extra a11y work), data-heavy screens, conservative industries

### Era / origin

1919 Bauhaus Movement

### CSS

`border-radius: 0px (cards/inputs) or 9999px (buttons/FAB), box-shadow: 4px 4px 0px 0px #121212, active:translate-x-[2px] active:translate-y-[2px] active:shadow-none, border: 2px solid #121212, font-family: Outfit, font-weight: 900 uppercase tracking-tighter (headlines)`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Geometric shapes only (circle/square)
- Primary color blocking applied
- Hard offset shadows 4px
- border-2 border-black on all elements
- Mechanical press active state
- Outfit Black 900 uppercase headlines
- Safe area (pt-safe pb-safe) respected
- Thumb-friendly h-12/h-14 touch targets
