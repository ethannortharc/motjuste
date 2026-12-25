---
id: mj-crepq4ep
slug: trust-authority-conversion
name:
  zh: 社会认同落地页
  en: Social proof landing page
type: ui-pattern
domains:
  - design/landing
definition:
  zh: 先用资质和数据建立信任再引导咨询的落地页
  en: A landing page pattern that builds credibility with proof such as logos, certifications and stats, then leads to a clear sales-oriented call to action.
checklist:
  - id: p1
    zh: 用第三方的证据建立信任：客户标志、认证、奖项或媒体报道
    en: 'Trust is built with third-party evidence: client logos, certifications, awards or press mentions'
    src: ai-draft-claude-opus-5-5
  - id: p2
    zh: 有具体的数字证据，如客户数量、使用量或客户取得的成果
    en: Specific figures back the claims, such as customer counts, usage numbers or results customers achieved
    src: ai-draft-claude-opus-5-5
  - id: p3
    zh: 证据放在行动按钮附近，打消最后的犹豫
    en: Proof sits next to the call to action, to answer last doubts
    src: ai-draft-claude-opus-5-5
  - id: p4
    zh: 整页只有一个主要行动，如预约演示或获取报价
    en: The whole page drives one main call to action, such as Book a demo or Get a quote
    src: ai-draft-claude-opus-5-5
confusables:
  - term: hero-testimonials-cta
    boundary:
      zh: 该模式以客户评价轮播作社会证明，而非资质、认证和数据
      en: This flow uses a testimonials carousel as social proof rather than certifications, logos and stats
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Trust & Authority
    lang: en
    src: ui-ux-pro-max
  - text: 企业信任型落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: B2B 可信背书页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 客户 logo 墙落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 联系销售落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: enterprise trust landing page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: credibility-first landing page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: 信任权威＋转化型落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design a Trust & Authority + Conversion landing page: hero with credibility, then proof (logos, certs, stats), solution overview, and a clear Contact Sales CTA. Use navy/grey with trust blue, accent only for CTA, and a pausable logo carousel.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 设计信任权威＋转化型（Trust & Authority + Conversion）落地页：首屏展示可信度，接着是证明（logo、认证、数据）、方案概述和清晰的联系销售 CTA。用深蓝灰配色，强调色仅用于 CTA，logo 轮播可暂停。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: ui-pattern/landing-security
    prompt: 'Build the landing page for a cybersecurity audit firm as one self-contained HTML file with inline CSS and JavaScript. No external assets: draw images and video placeholders with CSS or inline SVG. Page structure and design: {{term}}. Reply with the HTML only.'
    output: html
    zh: 用一个自包含的 HTML 文件（可用 CSS 和 JavaScript）做一家网络安全审计公司的落地页，页面结构和设计：{{term}}。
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
upstream_key: ui-ux-pro-max:landing/trust-authority-conversion
---

Keywords: trust & authority, trust, authority, conversion, credibility, enterprise, carousel accessibility, keyboard accessible carousel, pause auto rotation, reduced motion final state

### Section order

Hero (mission/credibility) > Proof (logos, certs, stats) > Solution overview > Clear CTA path

### Primary CTA placement

Contact Sales / Get Quote (primary) + Nav

### Color strategy

Navy/Grey corporate. Trust blue. Accent for CTA only.

### Recommended effects

Logo carousel, stat counters, testimonial strip

### Conversion

Security badges. Case studies. Transparent pricing. Low-friction form. Provide pause/stop and stop the logo carousel on focus, hover, and reduced motion. Previous/next controls provide the keyboard equivalent; pause offscreen/hidden and render a static logo set under reduced motion.
