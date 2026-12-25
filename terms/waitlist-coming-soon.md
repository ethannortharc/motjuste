---
id: mj-nynhs2ah
slug: waitlist-coming-soon
name:
  zh: 候补名单落地页
  en: Waitlist landing page
type: ui-pattern
domains:
  - design/landing
definition:
  zh: 产品上线前收集邮箱并预热的落地页
  en: A pre-launch landing page that builds anticipation with a teaser or countdown and captures emails for early access.
checklist:
  - id: p1
    zh: 页面针对尚未上线的产品，目标是加入候补名单，而非购买或使用
    en: Page is for a product not yet available; the goal is joining a waitlist, not buying or using it
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 邮箱收集是唯一的主要行动
    en: Email capture is the single primary action
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 以预告或预览展示产品，而不提供完整使用
    en: Teaser or preview shows the product without full access to it
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 带有期待感提示，如倒计时、上线日期或抢先体验承诺
    en: Anticipation cue such as a countdown, launch date or early-access promise is present
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 提交后仅承诺日后通知，而不是开通账号或产品访问
    en: Confirmation only promises a future notification, not an account or product access
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 预约等待页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 抢先体验登记页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 上线倒计时页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 留邮箱等上线的页面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: pre-launch email signup page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: early access landing page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Waitlist/Coming Soon
    lang: en
    src: ui-ux-pro-max
  - text: 候补名单／即将上线页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Build a Waitlist/Coming Soon page: hero with countdown, product teaser, a prominent email form above the fold, and a verified, dated waitlist count. Pause decorative countdown motion offscreen and show a static final state under reduced motion.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 构建候补名单／即将上线页（Waitlist/Coming Soon）：首屏有倒计时，配产品预告和醒目的邮箱表单，候补人数需已核实并标注日期；倒计时在屏幕外暂停，减少动效时显示静态最终状态。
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
upstream_key: ui-ux-pro-max:landing/waitlist-coming-soon
---

Keywords: waitlist, coming-soon, launch, early-access, notify, countdown accessibility, pause animation, reduced motion final state, verified waitlist count

### Section order

Hero with countdown > Product teaser/preview > Email capture form > Social proof (waitlist count)

### Primary CTA placement

Email form prominent (above fold) + Sticky form on scroll

### Color strategy

Anticipation: Dark + accent highlights. Countdown in brand color. Urgency indicators.

### Recommended effects

Countdown timer animation, email validation feedback, success confetti, social share buttons

### Conversion

Explain early-access benefits without fabricated scarcity. Show a waitlist count only when it is current, verified, and dated. Provide a static launch deadline, pause decorative countdown motion when offscreen/hidden, and render the final readable timer state under reduced motion. Email form and referral actions remain keyboard operable.

### Implementation checklist

- Hero section with a launch countdown or deadline
- Product teaser or preview is shown
- Email capture form is prominent above the fold
- Waitlist count shown only if current, verified and dated
- Countdown pauses offscreen and shows a final static state under reduced motion
