---
id: mj-3cde99hn
slug: faq-documentation-landing
name:
  zh: 帮助中心首页
  en: Help center landing page
type: ui-pattern
domains:
  - design/landing
definition:
  zh: 以搜索和常见问题为主的帮助支持页
  en: A help-focused landing page built around a search bar, popular categories and an FAQ accordion, with a contact CTA for unresolved questions.
checklist:
  - id: p1
    zh: 以显眼的搜索栏为核心，用于查找答案
    en: Built around a prominent search bar for finding answers
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 以热门帮助分类作为入口
    en: Shows popular help categories as entry points
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 答案以可展开的FAQ手风琴形式呈现
    en: Answers appear in an expandable FAQ accordion
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 末尾提供联系/支持入口，处理未解决的问题
    en: Ends with a contact/support CTA for unresolved questions
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 目的是自助支持，而非推销产品
    en: Purpose is self-service support, not selling a product
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: pricing-focused-landing
    boundary:
      zh: 定价型落地页以价格方案对比为核心，而不是搜索和答疑
      en: Pricing-focused landing centers on comparing plans, not on search and answering questions
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 常见问题页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 知识库首页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 带搜索的帮助页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: FAQ page with search
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: knowledge base homepage
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: FAQ/Documentation Landing
    lang: en
    src: ui-ux-pro-max
  - text: FAQ/文档帮助落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Build an FAQ/Documentation landing page: hero with a prominent search bar, popular categories, an FAQ accordion, then a contact/support CTA. Keep colors minimal and readable, with brand-colored category icons.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 构建 FAQ/文档落地页（FAQ/Documentation Landing）：首屏为醒目的搜索栏，接着是热门分类、FAQ 手风琴，最后是联系支持 CTA；配色极简易读，分类图标用品牌色。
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
  text.checklist: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:landing/faq-documentation-landing
---

Keywords: faq, documentation, help, support, questions, faq/documentation, knowledge base

### Section order

Hero with search bar > Popular categories > FAQ accordion > Contact/support CTA

### Primary CTA placement

Search bar prominent + Contact CTA for unresolved questions

### Color strategy

Clean, high readability. Minimal color. Category icons in brand color. Success green for resolved.

### Recommended effects

Search autocomplete, smooth accordion open/close, category hover, helpful feedback buttons

### Conversion

Reduce support tickets. Track search analytics. Show related articles. Contact escalation path.

### Implementation checklist

- Hero contains a prominent search bar
- Popular categories section follows the hero
- FAQ accordion that opens and closes smoothly
- Contact/support CTA for unresolved questions
- Minimal color with category icons in brand color
