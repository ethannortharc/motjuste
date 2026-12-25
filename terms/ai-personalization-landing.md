---
id: mj-8nt927f4
slug: ai-personalization-landing
name:
  zh: 个性化落地页
  en: Personalized landing page
type: ui-pattern
domains:
  - design/landing
definition:
  zh: 按用户类型动态替换内容的落地页
  en: A landing page that swaps hero, features, testimonials and CTA dynamically based on the visitor's segment or data.
checklist:
  - id: p1
    zh: 首屏、功能、评价或行动按钮会根据访客分群或数据而变化
    en: Hero, features, testimonials or CTA change based on the visitor's segment or data
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 同一网址下，不同访客看到不同内容
    en: Different visitors see different content on the same URL
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 内容选择由访客信号（分群、行为、画像）驱动，而非固定版式
    en: Content choices are driven by a visitor signal (segment, behavior, profile), not a fixed layout
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 为未知或新访客提供默认版本
    en: A default version exists for unknown or new visitors
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 仍是单一目标的落地页，而非登录后的仪表盘
    en: Page is still a single-goal landing page, not a logged-in dashboard
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: ai-driven-dynamic-landing
    boundary:
      zh: 即时试用首屏落地页由用户输入现场生成结果，而不是按用户数据换内容
      en: Try-it-now hero landing page generates results live from user input rather than swapping content by user data.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 千人千面落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按用户变化的首页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 个性化官网首页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 智能推荐落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: dynamic content landing page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: AI Personalization Landing
    lang: en
    src: ui-ux-pro-max
  - text: AI 个性化落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Build an AI Personalization Landing page: a personalized hero, relevant features, tailored testimonials and a context-aware CTA by user segment, with fade transitions and a fallback for new users.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 构建AI个性化落地页（AI Personalization Landing）：个性化首屏、相关功能、定制评价和按用户细分的智能CTA，使用淡入淡出切换，并为新用户准备回退内容。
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
upstream_key: ui-ux-pro-max:landing/ai-personalization-landing
---

Keywords: ai, personalization, smart, recommendation, dynamic

### Section order

Dynamic hero (personalized) > Relevant features > Tailored testimonials > Smart CTA

### Primary CTA placement

Context-aware placement based on user segment

### Color strategy

Adaptive based on user data. A/B test color variations per segment.

### Recommended effects

Dynamic content swap, fade transitions, personalized product recommendations

### Conversion

Validate personalization with consent-aware product analytics. Requires analytics integration. Fallback for new users.

### Implementation checklist

- Hero content is personalized to the user
- Section order: dynamic hero, relevant features, tailored testimonials, smart CTA
- CTA placement depends on user segment
- Content swaps with fade transitions
- A fallback exists for new users
