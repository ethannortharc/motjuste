---
id: mj-sjq93ea2
slug: loading-skeleton
name:
  zh: 骨架屏
  en: Loading / Skeleton
type: motion
domains:
  - design/motion
definition:
  zh: 内容加载时显示的灰色占位块，带循环流光动画
  en: A looping placeholder animation, such as a shimmer sweep, shown while content loads asynchronously.
checklist:
  - id: p1
    zh: 在组件挂载或等待异步数据时触发
    en: Triggered on mount or while waiting for async data
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 循环时长约 1200-1600ms，缓动为 sine.inOut
    en: Loops for about 1200-1600ms per cycle with sine.inOut easing
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 流光用 CSS 渐变 background-position 扫过，而非透明度脉冲
    en: Shimmer is a CSS gradient background-position sweep, not opacity pulsing
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 每组骨架只有一个流光循环，统一在一条时间线上同步
    en: Only one shimmer loop per skeleton group, synced under one timeline
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 无限循环动画在卸载时被清除，避免泄漏
    en: Infinite tweens are killed on unmount to avoid leaks
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: lazy-loading-pattern
    boundary:
      zh: 懒加载是推迟加载资源或对象的策略，不是加载时的视觉占位
      en: Lazy Loading defers loading resources until needed; it is a loading strategy, not a visual placeholder.
    src: ai-draft-claude-sonnet-5-5
  - term: walking-skeleton
    boundary:
      zh: 行走骨架是端到端的最小可运行软件骨架，与界面动画无关
      en: Walking Skeleton is a minimal end-to-end working system, unrelated to UI loading animation.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 灰色占位加载
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 加载占位动画
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 流光占位块
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 闪光加载条
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: shimmer placeholder
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: skeleton loader
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: gray loading blocks
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Add a loading skeleton with a looping shimmer: sweep a CSS gradient via background-position over 1200-1600ms with sine.inOut easing, one synced loop per skeleton group. Kill the tween on unmount.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 添加带流光循环的骨架屏（loading skeleton）：用 CSS 渐变 background-position 扫过，周期 1200-1600ms，缓动 sine.inOut，每组骨架只用一个同步循环，卸载时清除动画。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: motion/news-feed
    prompt: 'Create one self-contained HTML file (inline CSS and JavaScript, no external assets) with a news feed whose articles arrive after a simulated 2-second delay. Motion direction: {{term}}. Reply with the HTML only.'
    output: html
    zh: 用一个自包含的 HTML 文件做一个新闻列表，文章在模拟的 2 秒延迟后才加载出来，动效方向：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:motion/loading-skeleton
---

Keywords: loading, skeleton, shimmer, pulse, stop animation offscreen, visibility pause, reduced motion final state

### Trigger, duration, easing

- Trigger: on mount / async wait
- Duration: 1200-1600ms loop
- Easing: sine.inOut

### Do

Use a CSS gradient background-position sweep rather than opacity pulsing; reads as 'loading' more clearly

### Don't

Don't run more than one shimmer loop per skeleton group; sync them under one timeline so the wave reads as a single unit

### Performance

repeat: -1 tweens are cheap but must be explicitly killed on unmount or they leak in SPA route changes

### GSAP snippet

```js
const tween = gsap.to('.skeleton', { backgroundPosition: '200% 0', duration: 1.4, ease: 'sine.inOut', repeat: -1 }); return () => tween.kill();
```

---

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

Keywords: progress, spinner, morphing loader, stop animation offscreen, visibility pause, timer cleanup, reduced motion final state

### Trigger, duration, easing

- Trigger: on mount / async wait
- Duration: 800-1200ms loop
- Easing: power1.inOut

### Do

Cap total loop duration under ~1.5s so long waits don't feel like the UI froze on a single beat

### Don't

Don't use elaborate loaders for sub-300ms waits; they flash and feel worse than no indicator

### Performance

Pause the timeline (tl.pause()) when the loading tab/view is not visible to save CPU on background tabs

### GSAP snippet

```js
const tl = gsap.timeline({ repeat: -1 }).to('.loader-dot', { y: -8, duration: 0.4, stagger: { each: 0.15, yoyo: true, repeat: 1 } }); const onVisibility = () => document.hidden ? tl.pause() : tl.resume(); document.addEventListener('visibilitychange', onVisibility); return () => { document.removeEventListener('visibilitychange', onVisibility); tl.kill(); };
```
