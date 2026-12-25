---
id: mj-qdzkeg5r
slug: minimal-single-column
name:
  zh: 极简单栏落地页
  en: Minimal Single Column
type: ui-pattern
domains:
  - design/landing
definition:
  zh: 只有一栏、一个大按钮的极简落地页
  en: A minimal landing page layout in a single column with a headline, short description, up to three benefits, one large CTA and a footer.
checklist:
  - id: p1
    zh: 所有内容在单列中自上而下排列
    en: All content stacks in one column, top to bottom
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 顺序为标题、简短描述、优点、CTA、页脚
    en: Sequence is headline, short description, benefits, CTA, footer
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 优点最多三条
    en: Lists at most three benefits
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 仅有一个大型主要CTA
    en: Exactly one large primary CTA
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 无多余导航，以留白和大字体为主
    en: No navigation clutter; whitespace and large type dominate
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: funnel-3-step-conversion
    boundary:
      zh: 三步漏斗落地页引导访客走问题、方案、行动三步，而不是只有标题加单个 CTA
      en: Funnel guides visitors through three steps (problem, solution, action) rather than a headline plus a single CTA.
    src: ai-draft-claude-sonnet-5-5
  - term: minimalism-and-swiss-style
    boundary:
      zh: 瑞士风格极简主义是基于多列网格的整体视觉风格，不是单栏落地页结构
      en: Swiss-style minimalism is a grid-based visual style, not a single-column landing page structure.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Minimal & Direct
    lang: en
    src: ui-ux-pro-max
  - text: 一屏一个按钮的页面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 极简单列落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 简单直接的落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 只有一个按钮的页面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: simple one-column landing page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: single CTA landing page
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Build a Minimal Single Column landing page: hero headline, short description, at most 3 benefit bullets, one large centered CTA, then footer. Use large type, ample whitespace, no nav clutter, subtle hover, mobile-first.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 做一个极简单栏落地页（Minimal Single Column）：主标题、简短描述、至多 3 条利益点、一个居中大 CTA、页脚。字号大、留白足、无导航干扰、悬停效果克制、移动优先。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: ui-pattern/landing-habits
    prompt: 'Build the landing page for a habit-tracking mobile app as one self-contained HTML file with inline CSS and JavaScript. No external assets: draw images and video placeholders with CSS or inline SVG. Page structure and design: {{term}}. Reply with the HTML only.'
    output: html
    zh: 用一个自包含的 HTML 文件（可用 CSS 和 JavaScript）做一款习惯打卡手机应用的落地页，页面结构和设计：{{term}}。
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
upstream_key: ui-ux-pro-max:landing/minimal-single-column
---

Keywords: minimal, simple, direct, minimal & direct, minimal-direct, single-column, clean

### Section order

Hero headline > Short description > Benefit bullets (3 max) > CTA > Footer

### Primary CTA placement

Center, large CTA button

### Color strategy

Minimalist: Brand + white #FFFFFF + accent. Verify CTA label text against its button fill at 4.5:1 minimum; use 7:1 only for an explicit AAA normal-text target.

### Recommended effects

Minimal hover effects. Smooth scroll. CTA scale on hover (subtle)

### Conversion

Single CTA focus. Large typography. Lots of whitespace. No nav clutter. Mobile-first.

### Implementation checklist

- Single column section order: hero headline, short description, benefit bullets, CTA, footer
- No more than 3 benefit bullets
- One large, centered primary CTA button
- Large typography with plenty of whitespace and no nav clutter
- CTA label contrast against button fill is at least 4.5:1
- Minimal hover effects, mobile-first
