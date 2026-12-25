---
id: mj-npfdtwfj
slug: page-transition
name:
  zh: 页面转场
  en: Page Transition
type: motion
domains:
  - design/motion
definition:
  zh: 路由切换时页面间的淡入淡出或滑动动画
  en: An animation played during a route change that moves the user from the outgoing page to the incoming one.
checklist:
  - id: p1
    zh: 由路由切换触发
    en: Triggered by a route change
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 淡入淡出时长约 200–300ms，缓动为 ease-in-out
    en: Fade transitions last about 200–300ms with an ease-in-out curve
    src: ai-draft-claude-opus-5-5
  - id: p3
    zh: 退出动画上限约 250ms，且比进入动画更快
    en: Exit animation is capped around 250ms and is faster than the entrance
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 动画不会阻塞导航
    en: Navigation is never blocked by the animation
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 退出结束前已预加载目标路由的关键资源
    en: The destination route's critical assets are preloaded before the exit finishes
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: motion-driven
    boundary:
      zh: 动效驱动的网页设计是以滚动、视差等动画为核心的整体视觉风格，而非单次路由切换的动画
      en: Motion-driven web design is an overall visual style built on scroll and parallax animation, not a single route-change animation.
    src: ai-draft-claude-sonnet-5-5
  - term: kinetic-typography
    boundary:
      zh: 动态文字排印是让文字本身运动的风格，而不是页面之间的切换
      en: Kinetic Typography animates the text itself rather than the switch between pages.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 切换页面的动画
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 路由切换动画
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 换页淡入淡出
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 页面切换效果
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: route change animation
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: fade between pages
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Add a page transition on route change: fade the outgoing page out in about 200ms, then fade the new page in, with power1.inOut easing. Never block navigation, and keep exit shorter than entrance.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 在路由切换时加入页面转场（page transition）：旧页面约 200ms 淡出，新页面再淡入，缓动用 power1.inOut。不要阻塞导航，退出动画要比进入更短。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: motion/three-pages
    prompt: 'Create one self-contained HTML file (inline CSS and JavaScript, no external assets) with a small single-page app with Home, Products and Contact pages switched from a top navigation bar without reloading. Motion direction: {{term}}. Reply with the HTML only.'
    output: html
    zh: 用一个自包含的 HTML 文件做一个不刷新、用顶部导航切换首页/产品/联系三个页面的小应用，动效方向：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:motion/page-transition
---

Keywords: route change, fade, page transition

### Trigger, duration, easing

- Trigger: route change
- Duration: 200-300ms
- Easing: power1.inOut

### Do

Preload the destination route's critical assets before the exit tween finishes

### Don't

Don't block navigation on animation; cap exit duration at ~250ms so the app never feels unresponsive

### Performance

Exit animation should always resolve faster than entrance (asymmetric timing) so back/forward feels snappy

### GSAP snippet

```js
gsap.to(main, { opacity: 0, duration: 0.2, onComplete: () => { navigate(); gsap.fromTo(main, { opacity: 0 }, { opacity: 1, duration: 0.2 }); } });
```

---

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

Keywords: route change, slide, overlay wipe

### Trigger, duration, easing

- Trigger: route change
- Duration: 400-600ms
- Easing: power2.inOut

### Do

Show a lightweight loading indicator if the destination route's data fetch outlasts the overlay

### Don't

Don't tie the overlay's reveal directly to data-fetch completion without a max-wait timeout; a slow API stalls the whole transition

### Performance

Prefer CSS transform (yPercent) over top/left to keep the overlay animation on the compositor thread

### GSAP snippet

```js
const tl = gsap.timeline(); tl.to('.transition-overlay', { yPercent: 0, duration: 0.4, ease: 'power2.inOut' }).call(navigate).to('.transition-overlay', { yPercent: -100, duration: 0.4, ease: 'power2.inOut', delay: 0.1 });
```

---

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

Keywords: shared element, morph, hero transition

### Trigger, duration, easing

- Trigger: route change
- Duration: 500-800ms
- Easing: expo.inOut

### Do

Verify the shared element exists in both DOM states before calling Flip.from to avoid a silent no-op

### Don't

Don't use shared-element transitions across more than one element pair per navigation; compounding Flips are hard to time correctly

### Performance

Flip recalculates layout (FLIP technique) so test on low-end devices for jank

### GSAP snippet

```js
const state = Flip.getState('.hero-image'); navigate(); Flip.from(state, { duration: 0.6, ease: 'expo.inOut', absolute: true, zIndex: 100 });
```
