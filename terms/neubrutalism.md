---
id: mj-epqh8sk6
slug: neubrutalism
name:
  zh: 新粗野主义
  en: Neubrutalism
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 粗黑边框加硬阴影、配色鲜艳的俏皮界面风格
  en: A playful UI style with thick black borders, hard offset shadows, flat saturated colors, bold type and no gradients.
checklist:
  - id: p1
    zh: 元素周围有粗实的黑色轮廓线
    en: Thick solid black outlines around elements
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 硬边偏移阴影，无模糊，通常朝右下
    en: Hard offset shadows with zero blur, usually down-right
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 平涂的高饱和亮色填充(黄、红、蓝),没有渐变
    en: Flat, saturated, bright fills (yellow, red, blue) with no gradients
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 粗壮的字体与块状、常为方形且略显粗糙的布局
    en: Bold, chunky type and blocky, often square or slightly raw layouts
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 俏皮、刻意粗粝的外观，同时仍是可用的界面
    en: Playful, deliberately raw look that is still usable as an interface
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: brutalism
    boundary:
      zh: 粗野主义网页设计更原始生硬、少修饰，新粗野主义则加入鲜艳配色和俏皮的硬阴影
      en: Brutalist web design is rawer and stark; Neubrutalism adds bright colors and playful hard offset shadows
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 黑粗边框硬阴影风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 丑萌风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Gen Z 粗线条风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Neo Brutalism
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: thick black border hard shadow style
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: neo-brutalist UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design a neubrutalist interface. Use: high contrast, hard black borders (3px+), bright pop colors, no blur, sharp or slightly rounded corners, bold typography, hard shadows (offset 4px 4px), raw aesthetic but functional.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: '使用新粗野主义（Neubrutalism）：3px 黑色实线边框、4px 4px 0 #000 这类硬偏移阴影、扁平高饱和配色、粗体字、直角，不使用渐变和模糊。'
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
upstream_key: ui-ux-pro-max:styles/neubrutalism
---

Keywords: Bold borders, black outlines, primary colors, thick shadows, no gradients, flat colors, 45° shadows, playful, Gen Z

### Effects & animation

box-shadow: 4px 4px 0 #000, border: 3px solid #000, no gradients, sharp corners (0px), bold typography

### Colors

#FFEB3B (Yellow), #FF5252 (Red), #2196F3 (Blue), #000000 (Black borders)
Limited accent colors, high contrast combinations, no gradients allowed

### Best for

Gen Z brands, startups, creative agencies, Figma-style apps, Notion-style interfaces, tech blogs

### Do not use for

Luxury brands, finance, healthcare, conservative industries (too playful)

### Era / origin

2020s Modern

### CSS

`border: 3px solid black, box-shadow: 5px 5px 0px black, colors: #FFDB58 #FF6B6B #4ECDC4, font-weight: 700, no gradients`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Hard borders (2-4px)
- Hard offset shadows
- High saturation colors
- Bold typography
- No blurs/gradients
- Distinctive 'ugly-cute' look
