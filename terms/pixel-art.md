---
id: mj-x5br4hqr
slug: pixel-art
name:
  zh: 像素风
  en: Pixel Art
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 用清晰方块像素和有限配色做出的复古游戏画风
  en: A digital art style of visibly blocky, sharp-edged images made with a small colour palette, recalling early video games.
checklist:
  - id: p1
    zh: 图形由可见的方形像素构成，边缘生硬无抗锯齿
    en: Graphics are built from visible, square pixels with hard, unsmoothed edges
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 调色板有限，让人联想到 8 位或 16 位硬件
    en: Palette is small and limited, evoking 8-bit or 16-bit hardware
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 明暗用抖动或色块表现，而非平滑渐变
    en: Shading uses dithering or flat color blocks, not smooth gradients
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 文字使用位图或像素字体
    en: Type is a bitmap or pixel font
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 动画为逐帧精灵式，过渡是跳变而非缓动
    en: Motion is frame-by-frame sprite style with stepped, not eased, transitions
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: retro-futurism
    boundary:
      zh: 复古未来主义是对过去想象的未来感，不要求方块像素和有限调色板
      en: Retro-futuristic UI imagines the future as seen from the past and does not require blocky pixels or limited palettes
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 8位游戏风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 复古游戏画风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 马赛克方块风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 红白机风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 像素画
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 8-bit style
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: retro game graphics
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: blocky pixelated look
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design a pixel art inspired interface. Use: pixelated fonts, 8-bit or 16-bit aesthetic, sharp edges (image-rendering: pixelated), limited color palette, blocky UI elements, retro gaming feel.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: '使用像素风（Pixel Art）：采用 Press Start 2P 等像素字体，图像用 image-rendering: pixelated 保持锐利，以 box-shadow 做像素边框，配色有限且复古，版式方块化，不做抗锯齿。'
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
upstream_key: ui-ux-pro-max:styles/pixel-art
---

Keywords: Retro, 8-bit, 16-bit, gaming, blocky, nostalgic, pixelated, arcade

### Effects & animation

Frame-by-frame sprite animation, blinking cursor, instant transitions, marquee text

### Colors

- Primary colors (NES Palette), brights, limited palette
- Black outlines, shading via dithering or block colors

### Best for

Indie games, retro tools, creative portfolios, nostalgia marketing, Web3/NFT

### Do not use for

Professional corporate, modern SaaS, high-res photography sites

### Era / origin

1980s Arcade

### CSS

`font-family: 'Press Start 2P', image-rendering: pixelated, box-shadow: 4px 0 0 #000 (pixel border), no anti-aliasing`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Pixelated fonts loaded
- Images sharp (no blur)
- CSS box-shadow for pixel borders
- Retro palette
- Blocky layout
