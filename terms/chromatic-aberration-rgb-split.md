---
id: mj-50205300
slug: chromatic-aberration-rgb-split
name:
  zh: 色差效果
  en: Chromatic aberration effect
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 红绿蓝通道错位产生彩色重影的故障视觉效果
  en: A visual effect that offsets the red, green and blue channels so colored fringes appear around text or images, imitating glitch or lens error.
checklist:
  - id: p1
    zh: 文字或图像的红、绿、蓝通道明显彼此错位
    en: Red, green and blue channels of text or imagery are visibly offset from each other
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 边缘出现彩色色边，但底层形状仍可辨认
    en: Colored fringes appear along edges while the underlying shape stays recognizable
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 效果呈现为镜头误差或信号故障，而非柔光或投影
    en: The effect reads as lens error or signal fault, not a soft glow or drop shadow
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 错位可在短时间内抖动或加剧，如故障或VHS失真
    en: Offset may jitter or intensify in short bursts, as in glitch or VHS distortion
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 常伴有扫描线、噪点等模拟瑕疵
    en: Usually paired with analog artifacts like scan lines or noise
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: retro-futurism
    boundary:
      zh: 复古未来主义界面是复古的未来想象整体风格，不是通道错位的滤镜效果
      en: Retro-futuristic UI is a broad aesthetic of past visions of the future, not a channel-offset glitch effect
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 故障风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 红蓝重影效果
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 抖音故障特效
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 三色错位文字
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 老录像带画面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: glitch text effect
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: red blue color offset
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: VHS glitch look
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Chromatic Aberration / RGB Split
    lang: en
    src: ui-ux-pro-max
  - text: RGB 色彩分离
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design with chromatic aberration RGB split effect. Use: color channel offset (R/G/B), glitch aesthetic, retro tech feel, VHS error look, lens distortion, scan lines, noise overlay, analog imperfection.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 使用 RGB 色彩分离（Chromatic Aberration / RGB Split）效果：用 text-shadow 或 drop-shadow 让红色与青色通道错位约 2px，故障动画时机可控，扫描线要细腻。保持文字可读，并支持减少动态效果。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  broader:
    - retro-futurism
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: ui-ux-pro-max:styles/chromatic-aberration-rgb-split
---

Keywords: RGB split, color fringing, glitch, retro tech, VHS, analog error, distortion, lens effect

### Effects & animation

RGB offset animation, glitch timing, scan line movement, noise flicker, distortion on hover

### Colors

Offset RGB: Red #FF0000, Green #00FF00, Blue #0000FF, Black #000000
Neon accents, scan lines, noise overlays, error colors

### Best for

Music platforms, gaming, tech brands, creative portfolios, nightlife, entertainment, video platforms

### Do not use for

Corporate, healthcare, finance, accessibility-critical, elderly users

### Era / origin

2020s Retro-Tech

### CSS

`filter: drop-shadow with offset colors, text-shadow: RGB offset (-2px 0 red, 2px 0 cyan), animation: glitch (random offset), ::before for scanlines, mix-blend-mode: screen for overlays`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- RGB split visible
- Glitch effect controlled
- Scan lines subtle
- Performance ok
- Readability maintained
- Reduced motion option
