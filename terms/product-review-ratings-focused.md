---
id: mj-31n5m33f
slug: product-review-ratings-focused
name:
  zh: 评价主导落地页
  en: Review-led landing page
type: ui-pattern
domains:
  - design/landing
definition:
  zh: 以综合评分和用户评价为核心来建立信任的落地页
  en: A landing page pattern built around aggregate ratings and individual user reviews to build trust, ending with a buy button or CTA.
checklist:
  - id: p1
    zh: 区块顺序：带产品和综合评分的首屏、评分分布、单条评价、购买/行动按钮
    en: 'Section order: Hero with product and aggregate rating, rating breakdown, individual reviews, Buy/CTA'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 行动按钮放在评价摘要之后，购买按钮与评价并排
    en: CTA placed after the reviews summary, with a Buy button alongside reviews
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 星级评分为金色，已验证标识为绿色
    en: Star ratings are gold and verified badges are green
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 标明已验证购买，评价可按星级筛选
    en: Verified purchases are marked and reviews can be filtered by rating
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: hero-testimonials-cta
    boundary:
      zh: 用户评价落地页用轮播展示精选感言，而不是评分分布和可筛选的评价列表
      en: Testimonial landing page uses a carousel of curated testimonials, not a rating breakdown with filterable reviews.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 评分评价为主的页面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 星级评论落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 口碑评价型页面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用户评价展示页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: reviews and ratings landing page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: star rating social proof page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Product Review/Ratings Focused
    lang: en
    src: ui-ux-pro-max
  - text: 评价评分型落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Create a review-focused landing page: hero with product and aggregate star rating, rating breakdown, individual reviews with verified-purchase badges and rating filters, then a Buy/CTA. Use gold stars and green verified badges.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 做一个评价评分型落地页（Product Review/Ratings Focused）：首屏展示产品和综合星级，接着是评分分布、带已验证购买标识且可按星级筛选的评价，最后是购买按钮。星标用金色，验证标识用绿色。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: ui-pattern/landing-vacuum
    prompt: 'Build the landing page for a robot vacuum cleaner as one self-contained HTML file with inline CSS and JavaScript. No external assets: draw images and video placeholders with CSS or inline SVG. Page structure and design: {{term}}. Reply with the HTML only.'
    output: html
    zh: 用一个自包含的 HTML 文件（可用 CSS 和 JavaScript）做一款扫地机器人的落地页，页面结构和设计：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
coined: true
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: ui-ux-pro-max:landing/product-review-ratings-focused
---

Keywords: reviews, ratings, testimonials, social-proof, social-proof-focused, stars

### Section order

Hero (product + aggregate rating) > Rating breakdown > Individual reviews > Buy/CTA

### Primary CTA placement

After reviews summary + Buy button alongside reviews

### Color strategy

Trust colors. Star ratings gold. Verified badge green. Review sentiment colors.

### Recommended effects

Star fill animations, review filtering, helpful vote interactions, photo lightbox

### Conversion

User-generated content builds trust. Show verified purchases. Filter by rating. Respond to negative reviews.
