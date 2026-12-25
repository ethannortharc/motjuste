---
id: mj-y8wr163d
slug: micro-interactions
name:
  zh: 微交互
  en: Micro-interactions
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 对用户操作给出即时反馈的小动画
  en: Small, subtle animated responses to user actions, such as hover, swipe, loading and success or error states, giving visual or haptic feedback.
checklist:
  - id: p1
    zh: 每个动画都是对某一具体用户操作或系统事件(悬停、点按、滑动、提交)的小型响应
    en: Each animation is a small response to one specific user action or system event (hover, tap, swipe, submit)
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 局限于单个元素或控件，而非整页或全场景效果
    en: Confined to a single element or control, not a full-page or scene-wide effect
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 对状态变化(加载、成功、错误)给出清晰反馈
    en: Gives clear feedback on state change, such as loading, success or error
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 短暂而含蓄，辅助任务而不抢夺注意力
    en: Brief and subtle, supporting the task without drawing attention away from it
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 可包含触觉或手势反馈，而不仅是视觉效果
    en: May include haptic or gesture feedback, not only visuals
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: hover-micro-interaction
    boundary:
      zh: 悬停微交互只指鼠标悬停触发的细微动画，是微交互的一种
      en: Hover Micro-interaction is only the subtle animation triggered by pointer hover, one kind of micro-interaction
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 点一下有小动画
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按钮反馈动效
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 细节动效
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 操作反馈动画
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: small button feedback animations
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: subtle UI response animations
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design with delightful micro-interactions: small 50-100ms animations, gesture-based responses, tactile feedback, loading spinners, success/error states, subtle hover effects, haptic feedback triggers for mobile. Focus on responsive, contextual interactions.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 加入微交互（Micro-interactions）：为悬停、按下、滑动和捏合添加 50-100 毫秒的小动画，加载转圈流畅，成功/错误状态清晰。效果保持细微，并提供视觉或触觉反馈。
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
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:styles/micro-interactions
---

Keywords: Small animations, gesture-based, tactile feedback, subtle animations, contextual interactions, responsive

### Effects & animation

Small hover (50-100ms), loading spinners, success/error state anim, gesture-triggered (swipe/pinch), haptic

### Colors

Subtle color shifts (10-20%), feedback: Green #22C55E, Red #EF4444, Amber #F59E0B
Accent feedback, neutral supporting, clear action indicators

### Best for

Mobile apps, touchscreen UIs, productivity tools, user-friendly, consumer apps, interactive components

### Do not use for

Desktop-only, critical performance, accessibility-first (alternatives needed)

### Era / origin

2020s Modern

### CSS

`animation: short 50-100ms, transition: hover states, @media (hover: hover) for desktop, :active for press, haptic-feedback CSS/API, loading animation smooth loop`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Micro-animations 50-100ms
- Gesture-responsive
- Tactile feedback visual/haptic
- Loading spinners smooth
- Success/error states clear
- Hover effects subtle
