---
id: mj-c5w8t8bt
slug: enterprise-gateway
name:
  zh: 企业落地页
  en: Enterprise landing page
type: ui-pattern
domains:
  - design/landing
definition:
  zh: 按行业和角色分流访客、突出信任的企业官网首页
  en: A corporate landing page that routes visitors by industry and role, with strong trust signals and a Contact Sales call to action.
checklist:
  - id: p1
    zh: 按行业或角色把访客引到对应的方案
    en: Visitors are routed to solutions by industry or by role
    src: ai-draft-claude-opus-5-5
  - id: p2
    zh: 有客户标志、案例或认证等信任信息
    en: Trust signals such as client logos, case studies or certifications are shown
    src: ai-draft-claude-opus-5-5
  - id: p3
    zh: 主要行动是联系销售或预约演示，不是自助注册
    en: The main call to action is Contact Sales or Book a Demo, not self-service sign-up
    src: ai-draft-claude-opus-5-5
  - id: p4
    zh: 讲清安全、合规和规模：如 SOC 2、单点登录、可用性承诺
    en: Security, compliance and scale are addressed, for example SOC 2, single sign-on or an uptime commitment
    src: ai-draft-claude-opus-5-5
confusables:
  - term: api-gateway
    boundary:
      zh: API 网关是聚合后端 API 的基础设施，不是面向访客的网页
      en: An API gateway is backend infrastructure aggregating APIs, not a visitor-facing page.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 企业官网首页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: B2B 门户落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按行业分流的首页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 大公司官网首页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: corporate portal landing page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: B2B enterprise homepage
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Enterprise Gateway
    lang: en
    src: ui-ux-pro-max
  - text: 企业门户式落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design an Enterprise Gateway landing page: hero video, solutions by industry and role, client logos, then Contact Sales as primary CTA with Login secondary. Use a navy/grey palette, a mega menu, visible trust signals, and pausable, keyboard-operable carousels.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 设计企业门户式落地页（Enterprise Gateway）：首屏视频，随后按行业和角色展示方案、客户标志，最后是联系销售；主按钮为联系销售，登录为次按钮。采用藏青/灰配色、大型下拉菜单、突出信任标志，轮播可暂停且支持键盘操作。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: ui-pattern/landing-logistics
    prompt: 'Build the landing page for an enterprise logistics software company as one self-contained HTML file with inline CSS and JavaScript. No external assets: draw images and video placeholders with CSS or inline SVG. Page structure and design: {{term}}. Reply with the HTML only.'
    output: html
    zh: 用一个自包含的 HTML 文件（可用 CSS 和 JavaScript）做一家企业物流软件公司的落地页，页面结构和设计：{{term}}。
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
upstream_key: ui-ux-pro-max:landing/enterprise-gateway
---

Keywords: enterprise, corporate, gateway, solutions, portal, trust, authority, trust & authority, carousel accessibility, keyboard accessible carousel, pause auto rotation, reduced motion final state

### Section order

Hero (Video/Mission) > Solutions by Industry > Solutions by Role > Client Logos > Contact Sales

### Primary CTA placement

Contact Sales (Primary) + Login (Secondary)

### Color strategy

Corporate: Navy/Grey. High integrity. Conservative accents.

### Recommended effects

Slow video background, logo carousel, tab switching for industries

### Conversion

Path selection (I am a...). Mega menu navigation. Trust signals prominent. Provide pause/stop for video and rotating logos; stop on focus and reduced motion. Logo carousel controls must be keyboard operable; pause moving media offscreen/hidden and render a static final state under reduced motion.
