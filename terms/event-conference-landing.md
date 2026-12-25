---
id: mj-vhaqfwdy
slug: event-conference-landing
name:
  zh: 活动落地页
  en: Event landing page
type: ui-pattern
domains:
  - design/landing
definition:
  zh: 为会议活动做的落地页，含倒计时、嘉宾、日程和报名按钮
  en: A landing page for an event or conference that leads with date, location and countdown, then speakers, agenda, sponsors and a registration CTA.
checklist:
  - id: p1
    zh: 推广单一有日期的活动，目标是限时报名
    en: Promotes a single dated event with a time-bound registration goal
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 首屏首先展示日期、地点，常带倒计时
    en: Hero leads with date, location and often a countdown
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 讲者与日程是核心内容区块
    en: Speakers and agenda are core content sections
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 展示赞助商或合作方以建立可信度
    en: Sponsors or partners are shown as credibility
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 报名按钮在页面中反复出现
    en: Register CTA is repeated through the page
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: bold-typography-mobile-poster
    boundary:
      zh: 粗体排版是以超大标题为主的海报式界面风格，不是带报名流程的活动页
      en: Bold Typography is a poster-like style built on oversized headlines, not an event page with a registration flow
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 会议官网首页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 活动报名页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 带倒计时的活动页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 峰会宣传页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: conference website landing page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: event registration page with countdown
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Event/Conference Landing
    lang: en
    src: ui-ux-pro-max
  - text: 活动/会议落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Build an Event/Conference Landing page: hero with date, location and countdown, then speakers grid, agenda, sponsors and a sticky Register CTA. Show the exact deadline as text and show a static final state under reduced motion.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 制作活动/会议落地页（Event/Conference Landing）：首屏含日期、地点和倒计时，其后依次为嘉宾网格、日程、赞助商和吸附的报名按钮。截止时间以文字显示，减少动效时倒计时显示静态终态。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: ui-pattern/landing-conference
    prompt: 'Build the landing page for a two-day web developer conference in Lisbon as one self-contained HTML file with inline CSS and JavaScript. No external assets: draw images and video placeholders with CSS or inline SVG. Page structure and design: {{term}}. Reply with the HTML only.'
    output: html
    zh: 用一个自包含的 HTML 文件（可用 CSS 和 JavaScript）做里斯本一场为期两天的 Web 开发者大会的落地页，页面结构和设计：{{term}}。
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
upstream_key: ui-ux-pro-max:landing/event-conference-landing
---

Keywords: event, conference, meetup, registration, schedule, hero-centric design, hero-centric, countdown accessibility, pause animation, reduced motion final state

### Section order

Hero (date/location/countdown) > Speakers grid > Agenda/schedule > Sponsors > Register CTA

### Primary CTA placement

Register CTA sticky + After speakers + Bottom

### Color strategy

Urgency colors (countdown). Event branding. Speaker cards professional. Sponsor logos neutral.

### Recommended effects

Countdown timer, speaker hover cards with bio, agenda tabs, early bird countdown

### Conversion

Early bird pricing with deadline. Social proof (past attendees). Speaker credibility. Multi-ticket discounts. Expose the exact deadline as text; pause decorative countdown motion offscreen/hidden and show a static final state under reduced motion.

### Implementation checklist

- Hero shows event date, location and a countdown
- Sections follow the order: speakers grid, agenda, sponsors, register CTA
- Register CTA is sticky and repeated after speakers and at the bottom
- Exact deadline is shown as text, with the countdown paused offscreen and a static final state under reduced motion
- Conversion aids such as early-bird pricing, past attendee proof and speaker credibility
