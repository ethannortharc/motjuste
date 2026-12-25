---
id: mj-74kgz5pj
slug: app-store-style-landing
name:
  zh: 移动应用落地页
  en: Mobile app landing page
type: ui-pattern
domains:
  - design/landing
definition:
  zh: 仿应用商店样式、突出截图和下载按钮的推广页
  en: An app-store-style landing page promotes a mobile app with a device-mockup hero, screenshot carousel, features, ratings and prominent download buttons.
checklist:
  - id: p1
    zh: 以推广一款移动应用为核心
    en: Promotes one mobile app as the product
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 首屏以设备样机展示应用
    en: Hero features the app in a device mockup
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 截图轮播展示真实应用界面
    en: Screenshot carousel shows real app screens
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 以应用商店式的评分或评价作为社会证明
    en: Ratings or reviews appear as store-style social proof
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 主要行动按钮是 App Store 和 Google Play 下载按钮
    en: App Store and Google Play download buttons are the primary CTA
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 应用下载落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: App 推广页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 手机应用宣传页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 截图轮播下载页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: mobile app download landing page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: app promo page with screenshots
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: App Store Style Landing
    lang: en
    src: ui-ux-pro-max
  - text: 应用商店风格落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Build an App Store style landing page: hero with device mockup, accessible screenshot carousel, icon features, verified ratings, and prominent App Store and Play Store buttons. Carousel needs keyboard controls and must pause auto-rotation.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 构建应用商店风格落地页（App Store Style Landing）：设备样机主视觉、可访问的截图轮播、图标特性、已验证评分，以及醒目的 App Store 和 Play Store 下载按钮。轮播需支持键盘操作并可暂停自动播放。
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
upstream_key: ui-ux-pro-max:landing/app-store-style-landing
---

Keywords: app, mobile, download, store, install, carousel accessibility, keyboard accessible carousel, pause auto rotation, reduced motion final state, single pointer buttons

### Section order

Hero with device mockup > Screenshots carousel > Features with icons > Reviews/ratings > Download CTAs

### Primary CTA placement

Download buttons prominent (App Store + Play Store) throughout

### Color strategy

Dark/light matching app store feel. Star ratings in gold. Screenshots with device frames.

### Recommended effects

Device mockup rotations, screenshot slider, star rating animations, download button pulse

### Conversion

Show real screenshots and only current verified ratings. Provide platform-specific CTAs, buttons and keyboard controls in addition to swipe, and pause any auto-rotation. Stop auto-rotation on focus, hover, offscreen/hidden, or reduced motion and render the selected screenshot as the static final state.

### Implementation checklist

- Section order: hero with device mockup, screenshots carousel, features with icons, reviews/ratings, download CTAs
- App Store and Play Store download buttons prominent throughout
- Real screenshots in device frames
- Only current, verified ratings shown
- Carousel has buttons and keyboard controls and pauses auto-rotation
- Reduced motion shows the selected screenshot statically
