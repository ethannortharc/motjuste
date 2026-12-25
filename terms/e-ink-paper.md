---
id: mj-h8wwarz0
slug: e-ink-paper
name:
  zh: 电子墨水风格界面
  en: E-ink style UI
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 仿纸张的哑光低干扰界面风格，高对比黑字
  en: A paper-like, matte, high-contrast visual style with off-white backgrounds, ink-black text, no animation and a calm reading focus.
checklist:
  - id: p1
    zh: 背景为米白、哑光的纸质感，而非纯白或光泽面
    en: Off-white, matte, paper-like background rather than pure white or glossy
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 底色上使用近黑墨色文字，整体接近单色
    en: Near-black ink text on that background; monochrome palette
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 无渐变与动效，变化为瞬时或翻页式
    en: No fades or motion; changes are instant or page-turn-like
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 无阴影、渐变或发光，扁平，可带细微颗粒
    en: No shadows, gradients or glow; flat with optional subtle grain
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 版式面向长文阅读，界面元素克制安静
    en: Layout favors long-form reading with calm, sparse chrome
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: tufte-style
    boundary:
      zh: Tufte 风格强调高信息密度与极简图表，不一定模仿纸张质感
      en: Tufte style stresses high information density and minimal charts, not necessarily a paper texture.
    src: ai-draft-claude-sonnet-5-5
  - term: anti-polish-raw-aesthetic
    boundary:
      zh: 反精致风刻意粗糙、手绘感，电子墨水风格则安静克制
      en: Anti-Polish is deliberately rough and hand-made; E-Ink/Paper is calm and restrained.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: E-Ink Paper
    lang: en
    src: ui-ux-pro-max
  - text: Kindle 那种纸质感
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 仿纸张界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 水墨屏风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 护眼阅读风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: paper-like UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Kindle style interface
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: e-reader look
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: 电子墨水纸感风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design an e-ink/paper style interface. Use: high contrast black on off-white, paper texture, no animations (instant transitions), reading-focused, minimal UI chrome, distraction-free, calm aesthetic, monochrome.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 采用电子墨水纸感风格（E-Ink / Paper）：米白纸张背景（#FDFBF7）、墨黑文字、衬线阅读字体，无渐变、无过渡动画，细浅边框并带轻微颗粒纹理。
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
upstream_key: ui-ux-pro-max:styles/e-ink-paper
---

Keywords: Paper-like, matte, high contrast, texture, reading, calm, slow tech, monochrome

### Effects & animation

No motion blur, distinct page turns, grain/noise texture, sharp transitions (no fade)

### Colors

- Off-White #FDFBF7, Paper White #F5F5F5, Ink Black #1A1A1A
- Pencil Grey #4A4A4A, Highlighter Yellow #FFFF00 (accent)

### Best for

Reading apps, digital newspapers, minimal journals, distraction-free writing, slow-living brands

### Do not use for

Gaming, video platforms, high-energy marketing, dark mode dependent apps

### Era / origin

2020s Digital Well-being

### CSS

`background: #FDFBF7 (paper white), color: #1A1A1A, transition: none, font-family: serif for reading, no gradients, border: 1px solid #E0E0E0, texture overlay (noise)`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Paper background color
- High contrast text
- No animations
- Reading optimized
- Distraction-free
- Print-friendly
