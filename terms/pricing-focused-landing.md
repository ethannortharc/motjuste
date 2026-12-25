---
id: mj-e07znevp
slug: pricing-focused-landing
name:
  zh: 定价页
  en: Pricing page
type: ui-pattern
domains:
  - design/landing
definition:
  zh: 以三档价格卡片为核心的落地页
  en: A landing page built around three pricing tier cards, followed by feature comparison, FAQ and a final CTA.
checklist:
  - id: p1
    zh: 页面围绕并列的定价档位卡片组织
    en: Page is organized around side-by-side pricing tier cards
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 通常为三档，其中一档作为推荐方案被突出
    en: Typically three tiers, with one recommended plan highlighted
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 月付/年付开关可切换所显示的价格
    en: Monthly/annual toggle changes the displayed prices
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 卡片之后是功能对比，再是常见问题
    en: Feature comparison follows the cards, then FAQ
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 每张卡片自带行动按钮，页面末尾有最终行动号召
    en: Each card carries its own CTA, and a final CTA closes the page
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: comparison-table-focus
    boundary:
      zh: 对比表+CTA 以产品与竞品的对比表为中心，而非价格档位
      en: Comparison Table + CTA centers on a product-versus-competitors table, not price tiers.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 三档价格卡片页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 订阅方案落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 价格套餐页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 主打定价的页面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: pricing tiers landing page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: subscription plans page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: 套餐价格页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 订阅档位页面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 价格方案对比页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 带购买按钮的价格页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: pricing plans page with buttons
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: SaaS pricing page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Pricing Page + CTA
    lang: en
    src: ui-ux-pro-max
  - text: 定价页 + CTA
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Pricing-Focused Landing
    lang: en
    src: ui-ux-pro-max
  - text: 定价聚焦落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Build a pricing-focused landing page: hero value proposition, three pricing cards with the popular plan highlighted, feature comparison, FAQ, final CTA. Include a monthly/annual toggle with real totals and a sticky nav CTA.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 制作定价聚焦落地页（Pricing-Focused Landing）：首屏价值主张、三档价格卡片并突出热门方案、功能对比、FAQ、结尾 CTA。带月付/年付切换并显示实际总价，导航栏放吸顶 CTA。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 'Design a Pricing Page + CTA: pricing headline, plan comparison cards each with a CTA button, a feature comparison table, FAQ and a final CTA. Add a monthly/yearly toggle and a sticky nav CTA.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 设计定价页 + CTA（Pricing Page + CTA）：定价标题、带 CTA 按钮的套餐对比卡片、功能对比表、FAQ 和结尾 CTA。加入月/年切换和导航吸顶 CTA。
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
  text.more: ai-draft-claude-sonnet-5-5
  text.checklist: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:landing/pricing-focused-landing
merged_from:
  - mj-q5d3dqm3
---

Keywords: pricing, price, cost, plans, subscription

### Section order

Hero (value proposition) > Pricing cards (3 tiers) > Feature comparison > FAQ > Final CTA

### Primary CTA placement

Each pricing card + Sticky CTA in nav + Bottom

### Color strategy

Popular plan highlighted (brand color border/bg). Free: grey. Enterprise: dark/premium.

### Recommended effects

Price toggle monthly/annual animation, card hover lift, FAQ accordion smooth open

### Conversion

Show actual monthly and annual totals and savings transparently. Explain plan differences and address objections in the FAQ.

---

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

Keywords: pricing, plans, tiers, comparison, cta

### Section order

Hero (pricing headline) > Price comparison cards > Feature comparison table > FAQ section > Final CTA

### Primary CTA placement

Each card: CTA button. Sticky CTA in nav

### Color strategy

Free: Grey, Starter: Blue, Pro: Green/Gold, Enterprise: Dark. Cards: 1px border, shadow

### Recommended effects

Price toggle animation (monthly/yearly), card comparison highlight, FAQ accordion open/close

### Conversion

Highlight the plan that matches the intended audience and show actual annual savings transparently. Use FAQs to address concerns.

### More key points

- Hero with pricing headline
- Price comparison cards with a CTA button each
- Feature comparison table
- FAQ section answering concerns
- Sticky CTA in nav and final CTA
- Monthly/yearly toggle with real savings shown

### Implementation checklist

- Hero states the value proposition first
- Three pricing tier cards follow the hero
- Popular plan highlighted with brand color
- Monthly/annual toggle with real totals and savings
- Feature comparison, FAQ and final CTA in order
- CTA on each card and in sticky nav
