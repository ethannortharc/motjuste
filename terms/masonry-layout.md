---
id: mj-m4s0nry7
slug: masonry-layout
name:
  zh: 瀑布流布局
  en: Masonry layout
type: ui-pattern
domains:
  - design/layout
definition:
  zh: 等宽的列里，卡片按内容高度错落堆叠
  en: Cards in equal-width columns stack by their own height, so rows do not line up.
checklist:
  - id: p1
    zh: 所有列宽度相同
    en: All columns share the same width
  - id: p2
    zh: 卡片高度由内容决定，各不相同
    en: Card heights follow their content and differ
  - id: p3
    zh: 卡片在列内紧贴上一张向上填满，不留横向对齐的行
    en: Each card packs up under the one above it; there are no aligned rows
  - id: p4
    zh: 整体底边参差不齐
    en: The bottom edge of the layout is ragged
confusables:
  - term: bento-grid
    boundary:
      zh: 便当网格的卡片落在同一套行列上，边缘整齐，大小靠跨行跨列变化
      en: A bento grid snaps cards to shared rows and columns with clean edges; size varies by spanning cells
  - term: card-grid
    boundary:
      zh: 普通卡片网格的每一行对齐，卡片一样高
      en: A plain card grid aligns every row and keeps cards the same height
aliases:
  - text: 瀑布流
    lang: zh
  - text: Pinterest 那种布局
    lang: zh
  - text: 高度不一的卡片墙
    lang: zh
  - text: 小红书那种双列错落的卡片
    lang: zh
  - text: Pinterest layout
    lang: en
  - text: waterfall layout
    lang: en
snippets:
  - text: 'Use a masonry layout: equal-width columns where each card keeps its natural height and packs directly under the card above, with no aligned rows.'
    lang: en
    model: '*'
  - text: 用瀑布流（masonry）布局：所有列等宽，每张卡片保持自己内容的高度，紧接在同列上一张的下面，不留横向对齐的行，整体底边参差不齐。
    lang: zh
    model: '*'
relations:
  related:
    - bento-grid
status: draft
provenance:
  '*': motjuste-editorial
---

The name comes from bricklaying: pieces are stacked column by column, uneven in height yet leaving no gaps. Pinterest made it popular.
