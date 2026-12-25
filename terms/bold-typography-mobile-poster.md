---
id: mj-spex3nxc
slug: bold-typography-mobile-poster
name:
  zh: 粗体排版（海报式移动端）
  en: Bold Typography
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 以超大粗体标题、直角无阴影和大留白为主的海报式界面风格
  en: A poster-like editorial interface style built on oversized headlines, sharp square containers, no shadows, generous whitespace and one accent color.
checklist:
  - id: p1
    zh: 超大标题是主导视觉元素，如海报标题
    en: Oversized headline is the dominant visual element, like a poster title
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 容器为直角方形，无圆角
    en: Containers are sharp-cornered squares with no rounding
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 无阴影或层级抬升；层次和状态靠颜色或位置变化表达
    en: No shadows or elevation; depth and state come from color or position shifts
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 大量留白分隔各区块
    en: Generous empty space separates sections
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 单一强调色仅用于交互元素，底色为近黑与暖白
    en: A single accent color is reserved for interactive elements on a near-black and warm-white base
    src: ai-draft-claude-sonnet-5-5
  - id: p6
    zh: 行动号召为带下划线的文字，而非填充按钮
    en: Calls to action are underlined text, not filled buttons
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: neubrutalism
    boundary:
      zh: 新粗野主义用厚边框、硬阴影和鲜艳色块，而非克制的黑白加单一强调色
      en: Neubrutalism uses thick borders, hard shadows and bright color blocks, not a restrained dark palette with one accent.
    src: ai-draft-claude-sonnet-5-5
  - term: brutalism
    boundary:
      zh: 粗野主义网页设计刻意粗糙、反设计，而这里是精致克制的编辑式排版
      en: Brutalist web design is deliberately raw and anti-design, whereas this style is refined editorial typography.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 超大标题海报风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 杂志封面式排版
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 大字报风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 满屏大字界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: huge headline poster style
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: editorial big type mobile UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Design a Bold Typography (Mobile Poster) mobile interface using bold typography, editorial, poster, broadsheet, vermillion, negative space, edge-to-edge type, underline CTA. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 使用粗体排版（Bold Typography，海报式移动端）：主标题48–72px，约为正文5倍，字距紧凑、文字贴边。容器0圆角、无阴影，行动按钮用下划线，区块间距60px以上，近黑与暖白配色，仅用朱红色强调交互，过渡200ms。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  broader:
    - exaggerated-minimalism
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:styles/bold-typography-mobile-poster
---

Keywords: bold typography, editorial, poster, broadsheet, vermillion, negative space, edge-to-edge type, underline CTA, near-black, warm white

### Effects & animation

Hero headlines 48–72px (5:1 vs body size), tight tracking (-1.5px), edge-to-edge type, massive vertical spacing (60px+), underline CTAs (2–3px accent line), instant 200ms transitions (no bounce), strictly 0px radius containers, color shifts for active state instead of elevation

### Colors

- Near Black #0A0A0A, Warm White #FAFAFA
- Muted #1A1A1A, Secondary Text #737373, Accent Vermillion #FF3D00, Border #262626

### Best for

Creative brand heroes, reading-focused apps, event/exhibition pages, editorial mobile experiences, landing hero sections

### Do not use for

Utility dashboards, kids apps, playful consumer products, contexts needing many icons or heavy imagery

### Era / origin

Editorial 2020s

### CSS

`backgroundColor: '#0A0A0A', color: '#FAFAFA', accent: '#FF3D00', borderColor: '#262626', borderRadius: 0, paddingHorizontal: 24, headline style: fontSize:56–72, fontWeight:'700/800', letterSpacing:-1.5, lineHeight:1.1*fontSize, body: fontSize:16–18, lineHeight:1.6*fontSize, underline CTA: 2–3px height View under text, transition: 200ms cubic-bezier(0.25,0,0,1)`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- H1 at least 4–5× body size
- All containers 0 radius
- Underline CTA pattern used
- Large vertical gaps between sections
- No shadows or soft corners
- Accent used only for interaction
- Text bleeds to/over screen edges
- Animation timings 200ms
