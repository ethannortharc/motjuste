---
id: mj-8zj1b190
slug: webinar-registration
name:
  zh: 网络研讨会报名页
  en: Webinar registration page
type: ui-pattern
domains:
  - design/landing
definition:
  zh: 带倒计时和报名表单、引导用户预约直播的落地页
  en: A landing page that drives sign-ups for a live webinar with a topic, countdown timer, speaker bio and registration form.
checklist:
  - id: p1
    zh: 页面推广一场明确的直播或定期活动，并写明主题
    en: Page promotes one specific live or scheduled session with a stated topic
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 注册表单用于预留该活动席位，收集姓名和邮箱
    en: Registration form reserves a seat, collecting name and email for that event
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 写明活动日期、时间和时区
    en: Event date, time and timezone are given
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 通过讲者简介和学习要点建立可信度
    en: Speaker bio and a list of what attendees will learn build credibility
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 倒计时指向活动开始时间，且页尾重复出现表单
    en: Countdown points to the session start, and the form is repeated near the end
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: event-conference-landing
    boundary:
      zh: 活动/会议落地页以日期、地点和倒计时为主，多为线下或大型会议，而非单场网络研讨会报名
      en: Event landing page leads with date, location and countdown for a broader event, not a single webinar sign-up
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 直播报名页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 线上讲座报名页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 网络研讨会落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: webinar 预约页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: webinar signup page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: live training registration page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Webinar Registration
    lang: en
    src: ui-ux-pro-max
snippets:
  - text: Build a webinar registration page with the topic, countdown timer and signup form in the hero, followed by what you'll learn, speaker bio, urgency and a second form. State the event time and timezone in text, and give the urgency ticker pause controls and a static reduced-motion state.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 制作网络研讨会报名页（Webinar Registration）：首屏放主题、倒计时和报名表单，随后依次是学习内容、讲者介绍、紧迫感区块和再次出现的表单。用文字写明活动时间和时区，紧迫感滚动条要有暂停控件，并在减少动态效果时显示静态状态。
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
  name.zh: ai-draft-claude-sonnet-5-5
  text.checklist: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:landing/webinar-registration
---

Keywords: webinar, registration, event, training, live, webinar ticker accessibility, pause ticker, verified seat availability, verified live status, reduced motion final state

### Section order

Hero (Topic + Timer + Form) > What you'll learn > Speaker Bio > Urgency/Bonuses > Form (again)

### Primary CTA placement

Hero (Right side form) + Bottom anchor

### Color strategy

Urgency: Red/Orange. Professional: Blue/Navy. Form: High contrast white.

### Recommended effects

Countdown timer, speaker avatar float, urgent ticker

### Conversion

State the event time and timezone in text. Claim limited seats or live status only when current capacity or stream state is verified and timestamped. Provide pause/hide controls for the urgency ticker, stop it offscreen/hidden, keep controls keyboard operable, and render a static final state under reduced motion.

### Implementation checklist

- Hero contains topic, countdown timer and registration form
- Section order: What you'll learn, Speaker bio, Urgency/bonuses, form again
- Event time and timezone stated in text
- Limited seats or live status claimed only when verified and timestamped
- Urgency ticker has keyboard-operable pause/hide controls and a static state under reduced motion
