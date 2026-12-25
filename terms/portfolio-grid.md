---
id: mj-ayr1v21t
slug: portfolio-grid
name:
  zh: 作品集网格
  en: Portfolio Grid
type: ui-pattern
domains:
  - design/landing
definition:
  zh: 首屏介绍加作品网格，用大图展示项目的个人作品页
  en: A portfolio landing layout that opens with a hero and showcases projects in a visual, masonry-style grid with hover details.
checklist:
  - id: p1
    zh: 页面以展示创作者姓名与职业的首屏开场
    en: Page opens with a hero giving the creator's name and role
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 作品以视觉优先、错落的瀑布流式网格呈现
    en: Projects appear as a visual-first, masonry-style grid of uneven tiles
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 作品信息在悬停时才显现，而非常驻显示
    en: Project details are revealed on hover, not shown permanently
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 以作品为主角：背景中性，强调色极少
    en: 'Work is the focus: neutral backdrop, minimal accent color'
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 网格之后依次是个人理念介绍与联系方式
    en: Followed by an about/philosophy section and contact
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: bento-grid
    boundary:
      zh: 便当网格是大小不一的卡片拼成的规整网格，每格一个要点，不是展示作品的图片墙
      en: Bento grid is a tidy grid of different-sized cards with one idea each, not an image wall for showcasing work
    src: ai-draft-claude-sonnet-5-5
  - term: card-grid
    boundary:
      zh: 卡片网格是等大卡片按行列对齐，不是错落的作品瀑布流
      en: Card grid uses same-size cards in aligned rows and columns, not a staggered masonry of work
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 作品展示网格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 设计师作品集页面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 图片墙作品页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 项目瀑布流展示
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: portfolio gallery layout
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: project showcase grid
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Build a Portfolio Grid landing page: hero with name and role, then a visual-first masonry project grid with hover overlay info, lightbox, category filter and lazy-loaded images, followed by about and contact. Use a neutral background, black/white text and a minimal accent.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 构建作品集网格（Portfolio Grid）落地页：首屏为姓名与身份，其后是视觉优先的瀑布流项目网格，带悬停信息、灯箱、分类筛选和图片懒加载，再接关于与联系。背景中性，文字黑白，强调色极简。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: ui-pattern/landing-illustrator
    prompt: 'Build the landing page for a freelance illustrator as one self-contained HTML file with inline CSS and JavaScript. No external assets: draw images and video placeholders with CSS or inline SVG. Page structure and design: {{term}}. Reply with the HTML only.'
    output: html
    zh: 用一个自包含的 HTML 文件（可用 CSS 和 JavaScript）做一位自由插画师的落地页，页面结构和设计：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
  text.checklist: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:landing/portfolio-grid
---

Keywords: portfolio, grid, showcase, gallery, masonry, portfolio grid + visuals

### Section order

Hero (Name/Role) > Project Grid (Masonry) > About/Philosophy > Contact

### Primary CTA placement

Project Card Hover + Footer Contact

### Color strategy

Neutral background (let work shine). Text: Black/White. Accent: Minimal.

### Recommended effects

Image lazy load reveal, hover overlay info, lightbox view

### Conversion

Visuals first. Filter by category. Fast loading essential.

### Implementation checklist

- Section order is Hero (name/role), project grid, about/philosophy, then contact
- Projects are shown as a masonry-style grid with visuals first
- Project cards reveal info on hover, with a lightbox view
- Background is neutral with black/white text and a minimal accent color
- Projects can be filtered by category and images load lazily
