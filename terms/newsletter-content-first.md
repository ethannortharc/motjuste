---
id: mj-1n2ez0gk
slug: newsletter-content-first
name:
  zh: 邮件订阅页
  en: Newsletter signup page
type: ui-pattern
domains:
  - design/landing
definition:
  zh: 首屏就放订阅表单、以内容为重心的极简落地页
  en: A minimal landing page layout for newsletters that leads with a value proposition and subscribe form, then recent issues and social proof.
checklist:
  - id: p1
    zh: 首屏将价值主张与订阅表单并列
    en: Hero pairs a value proposition with a subscribe form
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 展示近期期刊或存档作为内容证明
    en: Shows recent issues or archive as proof of content
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 包含社会证明和作者介绍
    en: Includes social proof and an author section
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 订阅表单在固定页头中重复出现
    en: Subscribe form repeats in a sticky header
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 以文字为主、纸张质感，仅订阅按钮使用强调色
    en: Text-focused, paper-like look with accent only on Subscribe
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 博客订阅落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 作者周刊主页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 首屏订阅表单页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: newsletter landing page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: subscribe page with archive
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Newsletter / Content First
    lang: en
    src: ui-ux-pro-max
  - text: 内容优先的订阅页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Build a Newsletter / Content First landing page: hero with value proposition and inline subscribe form, then recent issues, dated and verified subscriber count, and author bio, with a sticky header form and a paper-like minimal look.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 构建内容优先的订阅落地页（Newsletter / Content First）：首屏为价值主张和内嵌订阅表单，随后是往期文章、带日期且已核实的订阅数、作者介绍，配吸顶表单和纸张感极简风格。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: ui-pattern/landing-newsletter
    prompt: 'Build the landing page for a weekly newsletter about urban design as one self-contained HTML file with inline CSS and JavaScript. No external assets: draw images and video placeholders with CSS or inline SVG. Page structure and design: {{term}}. Reply with the HTML only.'
    output: html
    zh: 用一个自包含的 HTML 文件（可用 CSS 和 JavaScript）做一份讲城市设计的周刊邮件的落地页，页面结构和设计：{{term}}。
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
  text.checklist: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:landing/newsletter-content-first
---

Keywords: newsletter, content, writer, blog, subscribe, minimal & direct, minimal-direct, verified subscriber count, dated social proof

### Section order

Hero (Value Prop + Form) > Recent Issues/Archives > Social Proof (Subscriber count) > About Author

### Primary CTA placement

Hero inline form + Sticky header form

### Color strategy

Minimalist. Paper-like background. Text focus. Accent color for Subscribe.

### Recommended effects

Text highlight animations, typewriter effect, subtle fade-in

### Conversion

Keep the form to the fields actually required and link to a sample issue. Show a subscriber count only when it is current, verified, and dated; otherwise use qualitative social proof.

### Implementation checklist

- Hero with value proposition and subscribe form
- Section order: Recent Issues, Social Proof, About Author
- Inline hero form plus sticky header form
- Minimal paper-like background with accent color on Subscribe
- Subscriber count shown only if current, verified and dated
