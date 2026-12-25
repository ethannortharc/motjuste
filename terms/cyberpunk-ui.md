---
id: mj-4yjgtxt3
slug: cyberpunk-ui
name:
  zh: 赛博朋克 UI
  en: Cyberpunk UI
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 深色底配霓虹光、故障特效的终端风界面
  en: A dark interface style with glowing neon colours, glitch effects and terminal-like type, evoking a dystopian high-tech future.
checklist:
  - id: p1
    zh: 近黑背景配饱和霓虹强调色，如品红、青、绿
    en: Near-black background carries saturated neon accents such as magenta, cyan or green
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 霓虹元素带发光效果，仿佛自发光
    en: Neon elements glow, as if emitting light
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 文字或面板出现故障扭曲或错位
    en: Glitch distortions or offsets appear on text or panels
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 等宽、终端或HUD风格的字体与边框
    en: Monospace, terminal or HUD-style typography and framing
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 呈现反乌托邦科幻(科技黑色)气质，而非简洁的深色模式
    en: Evokes dystopian sci-fi (tech noir), not clean minimal dark mode
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: retro-futurism
    boundary:
      zh: 复古未来主义是怀旧的未来想象，不一定暗色或带故障与终端感
      en: Retro-futuristic UI is a nostalgic vision of the future, not necessarily dark, glitchy or terminal-like.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 黑客帝国那种界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 霓虹暗黑风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 赛博风界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 绿字黑底科幻风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: neon dark terminal UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: matrix style interface
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: sci-fi hacker UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design a cyberpunk interface. Use: neon colors on dark (#0D0D0D), terminal/HUD aesthetic, glitch effects, scanlines overlay, matrix green accents, monospace fonts, angular shapes, dystopian tech feel.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 采用赛博朋克 UI（Cyberpunk UI）风格：近黑背景（#0D0D0D），绿/品红/青色霓虹强调并带发光，轻微故障动画，可选扫描线，等宽字体，整体有终端感。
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
upstream_key: ui-ux-pro-max:styles/cyberpunk-ui
---

Keywords: Neon, dark mode, terminal, HUD, sci-fi, glitch, dystopian, futuristic, matrix, tech noir

### Effects & animation

Neon glow (text-shadow), glitch animations (skew/offset), scanlines (::before overlay), terminal fonts

### Colors

#00FF00 (Matrix Green), #FF00FF (Magenta), #00FFFF (Cyan), #0D0D0D (Dark)
Neon gradients, scanline overlays, glitch colors, terminal green accents

### Best for

Gaming platforms, tech products, crypto apps, sci-fi applications, developer tools, entertainment

### Do not use for

Corporate enterprise, healthcare, family apps, conservative brands, elderly users

### Era / origin

2020s Cyberpunk

### CSS

`background: #0D0D0D, color: #00FF00 or #FF00FF, font-family: monospace, text-shadow: 0 0 10px neon, animation: glitch (transform skew), ::before scanlines (repeating-linear-gradient)`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Dark background only
- Neon accents visible
- Glitch effect subtle
- Scanlines optional
- Monospace font
- Terminal aesthetic
