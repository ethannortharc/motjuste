---
id: mj-nvbpy5qn
slug: sketch-hand-drawn-mobile
name:
  zh: 手绘草图风界面
  en: Hand-drawn sketch UI
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 仿纸上手绘的界面风格，线条歪斜、阴影硬朗
  en: A mobile UI style imitating paper sketches, with wobbly hand-drawn shapes, handwriting fonts, hard offset shadows and tape or tack decorations.
checklist:
  - id: p1
    zh: 形状呈手绘感:轮廓不规则、略有抖动，而非规整几何
    en: 'Shapes look hand-drawn: irregular, wobbly outlines rather than clean geometry'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 标题和正文使用手写风格字体
    en: Handwriting-style typefaces are used for headings and body text
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 阴影为硬边偏移实心阴影，无模糊
    en: Shadows are hard, solid offsets with no blur
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 背景呈纸张质感，像笔记本或素描本
    en: Paper-like background suggests a notebook or sketchpad
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 元素上有胶带、图钉、涂鸦等拼贴式装饰
    en: Collage-style decorations such as tape, tacks or scribbles appear on elements
    src: ai-draft-claude-sonnet-5-5
  - id: p6
    zh: 元素略微倾斜，像手工摆放
    en: Elements sit slightly tilted, as if placed by hand
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: anti-polish-raw-aesthetic
    boundary:
      zh: Anti-Polish 是更粗粝的原始风，用扫描纹理和刻意的不完美，不限于纸张便签式的手绘
      en: Anti-Polish Raw is a rougher style using scanned textures and deliberate imperfection, not specifically the paper-and-tape sketch look
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 手绘涂鸦风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 便利贴纸张风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 手写体歪歪扭扭风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 草稿本风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: doodle paper style
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: post-it notebook look
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Sketch Hand-Drawn
    lang: en
    src: ui-ux-pro-max
  - text: 手绘草图风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Design a Sketch Hand-Drawn (Mobile) mobile interface using sketch, hand-drawn, handwriting, wobbly, imperfect, paper, kalam, organic. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 采用手绘草图风（Sketch Hand-Drawn）：暖色纸张背景，标题用 Kalam Bold，输入框用 PatrickHand，卡片圆角歪斜并略微旋转，使用硬边偏移阴影而非模糊。加入 SVG 胶带或图钉装饰，按钮按下时位移盖住阴影。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  broader:
    - anti-polish-raw-aesthetic
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: ui-ux-pro-max:styles/sketch-hand-drawn-mobile
---

Keywords: sketch, hand-drawn, handwriting, wobbly, imperfect, paper, kalam, organic, collage, post-it, tape, offset shadow, scribble

### Effects & animation

Wobbly borderRadius (unique per corner: 15/25/20/10), borderWidth 2–3 solid/dashed, hard offset shadow via rear View (4px,4px) #2D2D2D, Kalam Bold headings, PatrickHand Regular body, slight rotation (-1deg/1deg) on cards, absolute SVG scribble overlays (arrows/tape/tacks), jiggle -2deg↔2deg on error, LayoutAnimation spring on layout changes, Haptics on press, paper texture repeating background

### Colors

- Red Marker #FF4D4D, Pencil Black #2D2D2D
- Warm Paper #FDFBF7, Old Paper #E5E0D8, Blue Ballpoint #2D5DA1, Post-it Yellow #FFF9C4

### Best for

Low-fidelity prototyping, creative brands, children/picturebook apps, education tools, journaling apps, gamified puzzles

### Do not use for

Enterprise dashboards, high-density data tables, fintech precision tools, medical or legal apps

### Era / origin

Creative/Education

### CSS

`backgroundColor: '#FDFBF7', cardBg: '#FFFFFF', textPrimary: '#2D2D2D', accentRed: '#FF4D4D', accentBlue: '#2D5DA1', accentYellow: '#FFF9C4', border: '#2D2D2D', shadowView: 'offset 4px 4px #2D2D2D', wobblyRadius: [15,25,20,10], fontHeading: 'Kalam-Bold', fontBody: 'PatrickHand-Regular'`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Warm paper background texture applied
- Kalam Bold headings
- Wobbly corner radii on all cards
- Hard offset shadow View (not blur)
- Cards slightly rotated
- Button press shifts to cover shadow
- SVG tape/tack decorations
- PatrickHand for inputs
