---
id: mj-464v8kba
slug: dark-mode-oled
name:
  zh: OLED 深色模式
  en: Dark Mode (OLED)
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 纯黑或近黑背景配亮色强调的深色界面
  en: A dark interface style with deep black backgrounds, high-contrast text and vibrant accents, suited to OLED screens and low light.
checklist:
  - id: p1
    zh: 背景为纯黑或接近纯黑，而非中灰
    en: Backgrounds are true black or very near-black, not mid-gray
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 文字为浅色，与深色表面形成高对比
    en: Text is light and high-contrast against the dark surface
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 少量鲜艳强调色在暗底上突出
    en: A few vibrant accents stand out against the dark field
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 大面积为暗色，点亮像素少，利于OLED省电
    en: Large areas are dark so lit pixels are minimized, saving OLED power
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 层次来自细微的表面色差，而非浓重霓虹发光或特效
    en: Depth comes from subtle surface tints, not heavy neon glow or effects
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: cyberpunk-ui
    boundary:
      zh: 赛博朋克界面强调大量霓虹发光和故障感，OLED 深色模式发光极少、重在可读与省电
      en: Cyberpunk UI leans on heavy neon glow and glitch effects, while OLED dark mode keeps glow minimal and favors readability and power saving
    src: ai-draft-claude-sonnet-5-5
  - term: reversed-out
    boundary:
      zh: 反白是在深色底上放浅色文字的排版手法，而不是整套界面风格
      en: Reversed-out is the typographic technique of light type on a dark background, not a whole interface style
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Dark Mode
    lang: en
    src: ui-ux-pro-max
  - text: 纯黑夜间模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 黑底深色主题
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: OLED 省电黑
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 暗黑模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: true black dark theme
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: night mode
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: dark theme for OLED
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Create an OLED-optimized dark interface with deep black (#000000), dark grey (#121212), midnight blue accents. Use minimal glow effects, vibrant neon accents (green, blue, gold, purple), high contrast text. Optimize for eye comfort and OLED power saving.
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: '采用 OLED 深色模式（Dark Mode OLED）：背景用 #000000 或 #121212，不用白色背景，文字对比度至少 7:1，配鲜艳霓虹强调色，发光效果尽量少。'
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
upstream_key: ui-ux-pro-max:styles/dark-mode-oled
---

Keywords: Dark theme, low light, high contrast, deep black, midnight blue, eye-friendly, OLED, night mode, power efficient

### Effects & animation

Minimal glow (text-shadow: 0 0 10px), dark-to-light transitions, low white emission, high readability, visible focus

### Colors

- Deep Black #000000, Dark Grey #121212, Midnight Blue #0A0E27
- Vibrant accents: Neon Green #39FF14, Electric Blue #0080FF, Gold #FFD700, Plasma Purple #BF00FF

### Best for

Night-mode apps, coding platforms, entertainment, eye-strain prevention, OLED devices, low-light

### Do not use for

Print-first content, high-brightness outdoor, color-accuracy-critical

### Era / origin

2020s Modern

### CSS

`background: #000000 or #121212, color: #FFFFFF or #E0E0E0, text-shadow: 0 0 10px neon-color (sparingly), filter: brightness(0.8) if needed, color-scheme: dark`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Deep black #000000 or #121212
- Vibrant neon accents used
- Text contrast 7:1+
- Minimal glow effects
- OLED power optimization
- No white (#FFFFFF) background
