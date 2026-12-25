---
id: mj-hq7762z1
slug: academia-scholarly-mobile
name:
  zh: 暗黑学院风
  en: Dark academia UI
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 桃花心木、羊皮纸和黄铜色调的复古书卷气界面风格
  en: A scholarly, library-inspired visual style using mahogany, oak, parchment and brass tones, serif type, drop caps and vignettes.
checklist:
  - id: p1
    zh: 色调为深桃花心木、橡木、羊皮纸并配黄铜点缀
    en: Palette is dark mahogany, oak and parchment with brass accents
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 全程使用衬线字体，配首字下沉和罗马数字标题
    en: Serif typography throughout, with drop caps and Roman numeral headings
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 图片或卡片采用拱顶造型，令人联想图书馆窗框
    en: Arch-top framing on images or cards evokes library windows
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 厚重暗角和复古褐色调图像营造旧皮革书卷感
    en: Heavy vignette and sepia-toned imagery give an aged, leather-bound feel
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 动效缓慢平缓，无弹性动画或霓虹科技感
    en: Motion is slow and eased, with no springy or neon tech cues
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: editorial-grid-magazine
    boundary:
      zh: 编辑网格/杂志风强调栅格排版，不是木质、羊皮纸与黄铜的复古质感
      en: Editorial grid centers on grid-based layout, not a wood, parchment and brass antique feel.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 图书馆风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 复古书卷风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 羊皮纸黄铜风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: old library style
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: parchment and brass theme
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Academia
    lang: en
    src: ui-ux-pro-max
  - text: 学院风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Design a Academia (Scholarly Mobile) mobile interface using academia, library, mahogany, parchment, brass, crimson, serif, drop cap. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 使用学院风（Academia）：深桃花心木和橡木背景、羊皮纸色文字、黄铜色可点击元素、拱顶形图像、衬线字体、首字下沉、罗马数字和暗角叠加。动画缓慢且基于时间曲线，不用霓虹色和无衬线正文。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  broader:
    - editorial-grid-magazine
tasks:
  - id: visual-style/reading-notes
    prompt: 'Build the home screen of a mobile reading-notes app, 390 px wide as one self-contained HTML file with inline CSS and JavaScript. No external assets or libraries. Visual style: {{term}}. Reply with the HTML only.'
    output: html
    zh: 用一个自包含的 HTML 文件（可用 JavaScript）做读书笔记手机应用的首页（宽 390 px），视觉风格：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: ui-ux-pro-max:styles/academia-scholarly-mobile
---

Keywords: academia, library, mahogany, parchment, brass, crimson, serif, drop cap, arch-top, vignette, leather, scholarly, tactile

### Effects & animation

Deep mahogany backgrounds, oak surface cards, brass accented CTAs, arch-top hero/imagery, heavy vignette overlays, sepia-tinted images, drop caps with brass Cinzel, Roman numeral volume headings, slow timing-based animations (Easing.out poly(4)), zero neon or modern tech cues

### Colors

- Mahogany #1C1714, Oak #251E19
- Parchment #E8DFD4, Worn Leather #3D332B, Faded Ink #9C8B7A, Brass #C9A962, Library Crimson #8B2635

### Best for

Knowledge management apps, deep reading tools, ritual-heavy personal brands, lore-heavy RPG/roleplay apps, culture-specific community platforms

### Do not use for

Hyper-modern tech dashboards, neon/glassmorphism, playful Gen Z branding

### Era / origin

Timeless Scholarly

### CSS

`backgroundColor: '#1C1714', altSurface: '#251E19', textColor: '#E8DFD4', mutedBg: '#3D332B', borderColor: '#4A3F35', brass: '#C9A962', crimson: '#8B2635', borderRadius: 4 (default), archTopRadius: 100 for hero, shadowOpacity:0.4 shadowRadius:6 elevation:8 for cards, textShadow on headings, vignette overlay via LinearGradient`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Mahogany/oak/parchment palette applied
- Brass used on all tappable items
- Arch-top imagery used in hero/cards
- Drop caps & Roman numerals used
- Vignette overlay present
- No sans-serif body fonts
- No neon/bright modern colors
- Animations use non-spring timing
