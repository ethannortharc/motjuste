---
id: mj-c4rdgr1d
slug: card-grid
name:
  zh: 卡片网格
  en: Card grid
type: ui-pattern
domains:
  - design/layout
definition:
  zh: 一样大的卡片按行列整齐排开
  en: Same-size cards laid out in aligned rows and columns.
checklist:
  - id: p1
    zh: 每张卡片尺寸相同
    en: Every card has the same size
  - id: p2
    zh: 卡片按行和列对齐
    en: Cards align in rows and columns
  - id: p3
    zh: 卡片内部结构一致（如图、标题、说明的顺序相同）
    en: Cards share one internal structure (same order of image, title, text)
  - id: p4
    zh: 列数随屏幕宽度变化，卡片大小不变
    en: The column count changes with screen width while card size stays fixed
confusables:
  - term: bento-grid
    boundary:
      zh: 便当网格的卡片大小不一，靠跨行跨列制造主次
      en: A bento grid mixes card sizes by spanning rows and columns to set hierarchy
  - term: masonry-layout
    boundary:
      zh: 瀑布流的卡片高度不一，行不对齐
      en: Masonry lets card heights vary, so rows do not align
  - term: portfolio-grid
    boundary:
      zh: 作品集网格专用于作品集展示，以作品图为主，不一定是统一的卡片结构
      en: Portfolio Grid is specifically for showcasing work, centered on project images rather than a uniform card structure
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 等大卡片网格
    lang: zh
  - text: 商品列表那种一格一格的卡片
    lang: zh
  - text: uniform card grid
    lang: en
  - text: tile grid
    lang: en
  - text: 整齐的卡片列表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 应用商店那种格子
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a card grid: all cards the same size, aligned in rows and columns, each with the same internal structure (image, title, text). Column count adapts to screen width while card size stays fixed.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用卡片网格（Card grid）：所有卡片尺寸相同，按行列对齐，内部结构一致（图、标题、说明）。列数随屏幕宽度变化，卡片大小保持不变。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
provenance:
  '*': motjuste-editorial
---

The most common way to lay out a list: shop catalogues, app stores and portfolios all use it. When some items should stand out from others, a bento grid usually takes its place.
