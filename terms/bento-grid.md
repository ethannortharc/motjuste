---
id: mj-b3nt0g7d
slug: bento-grid
name:
  zh: 便当网格
  en: Bento grid
type: ui-pattern
domains:
  - design/layout
  - design/visual-style
definition:
  zh: 大小不一的卡片拼成的规整网格
  en: A tidy grid made of cards of different sizes, one idea per card.
checklist:
  - id: p1
    zh: 卡片尺寸不一，有的横跨两列或两行
    en: Cards vary in size; some span two columns or two rows
  - id: p2
    zh: 所有卡片严格对齐同一套网格
    en: Every card snaps to one shared grid
  - id: p3
    zh: 每张卡片只讲一个主题
    en: Each card holds a single topic
  - id: p4
    zh: 卡片之间的间距一致
    en: Gaps between cards are uniform
  - id: p5
    zh: 整体拼成一个完整的矩形，边缘没有参差
    en: The cards tile a clean rectangle with no ragged edges
confusables:
  - term: masonry-layout
    boundary:
      zh: 瀑布流列宽一致，卡片高度随内容错落，底边参差不齐
      en: Masonry keeps column widths equal and lets heights follow content, so the bottom edge is ragged
  - term: card-grid
    boundary:
      zh: 普通卡片网格里每张卡片一样大
      en: In a plain card grid every card has the same size
aliases:
  - text: 便当盒布局
    lang: zh
  - text: 大小不一的卡片网格
    lang: zh
  - text: 苹果发布会那种格子
    lang: zh
  - text: 卡片大小不一的网格
    lang: zh
  - text: Bento box layout
    lang: en
  - text: bento layout
    lang: en
  - text: grid of different sized cards
    lang: en
  - text: Bento Grids
    lang: en
    src: ui-ux-pro-max
snippets:
  - text: 'Use a bento grid layout: one rectangular grid of rounded cards in varied sizes (some spanning two columns or rows), uniform gaps, one idea per card, and no ragged edges.'
    lang: en
    model: '*'
  - text: 用便当网格（bento grid）布局：一套规整网格，圆角卡片大小不一（部分跨两列或两行），间距一致，每张卡片只放一个主题，整体拼成完整矩形。
    lang: zh
    model: '*'
relations:
  pairs_with:
    - glassmorphism
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': motjuste-editorial
upstream_key: ui-ux-pro-max:styles/bento-box-grid
---

The name comes from the Japanese lunch box, a square tray divided into compartments of different sizes with one dish in each. It became popular around 2020, after Apple used it heavily in its keynotes and product pages, and is common in feature overviews, personal sites and dashboards.

It differs from masonry in how it aligns: every box of a bento grid sits on one shared set of rows and columns, so the outer edges are even. Masonry aligns the columns only; card heights follow their content and the bottoms are uneven.

---

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

Keywords: Modular cards, asymmetric grid, varied sizes, Apple-style, dashboard tiles, negative space, clean hierarchy, cards

### Effects & animation

grid-template with varied spans, rounded-xl (16px), subtle shadows, hover scale (1.02), smooth transitions

### Colors

- Neutral base + brand accent, #FFFFFF, #F5F5F5, brand primary
- Subtle gradients, shadow variations, accent highlights for interactive cards

### Best for

Dashboards, product pages, portfolios, Apple-style marketing, feature showcases, SaaS

### Do not use for

Dense data tables, text-heavy content, real-time monitoring

### Era / origin

2020s Apple

### CSS

`display: grid, grid-template-columns: repeat(4, 1fr), grid-auto-rows: 200px, gap: 16px, border-radius: 24px, background: #FFFFFF, box-shadow: 0 4px 6px rgba(0,0,0,0.05)`
