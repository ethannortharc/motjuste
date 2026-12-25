---
id: mj-4t0yemq3
slug: carousel-auto-rotation
name:
  zh: 轮播图（自动轮播）
  en: Carousel / Auto-Rotation
type: motion
domains:
  - design/motion
definition:
  zh: 内容幻灯片按定时器自动切换，并可暂停
  en: A set of slides that advances by itself on a timer, with controls to pause and move between slides.
checklist:
  - id: p1
    zh: 有可见的上一张/下一张和播放/暂停控件
    en: Has visible previous/next controls and a play/pause control
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 焦点或悬停在轮播内时停止自动切换
    en: Auto-advance stops while focus or hover is inside the carousel
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 开启减少动态效果偏好时不自动切换
    en: Auto-advance is disabled when prefers-reduced-motion is set
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 滑出屏幕或标签页隐藏时暂停计时
    en: Timer pauses when offscreen (IntersectionObserver) or tab hidden (visibilitychange)
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 播报当前幻灯片但不移动焦点
    en: Current slide is announced without moving focus
    src: ai-draft-claude-sonnet-5-5
  - id: p6
    zh: 清理时断开观察器并清除计时器和监听器
    en: Cleanup disconnects the observer and clears timer and listeners
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 自动切换的幻灯片
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 自动滚动的横幅
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 首页轮播
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 会自己翻页的图片
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: auto-sliding banner
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: rotating slideshow
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: auto-advancing slider
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Build a carousel with auto-rotation: include previous/next and play/pause controls, pause on hover and focus, stop when offscreen or the tab is hidden, and disable auto-advance under prefers-reduced-motion. Announce the current slide without moving focus and clean up timers and observers.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 实现带自动轮播的轮播图（carousel auto-rotation）：提供上一张/下一张和播放/暂停控件，悬停或聚焦时暂停，离屏或标签页隐藏时停止，并在开启减少动态效果时关闭自动切换。播报当前幻灯片但不移动焦点，并清理计时器和观察器。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  definition.en: ai-draft-claude-opus-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:motion/carousel-auto-rotation
---

Keywords: carousel, auto-rotate, pause, focus, hover, reduced-motion, stop animation offscreen, visibility pause, timer cleanup, final state

### Trigger, duration, easing

- Trigger: timer / focus / hover / visibility
- Duration: user-controlled or stopped
- Easing: none

### Do

Provide previous/next and play/pause controls; announce the current slide without moving focus

### Don't

Don't auto-advance without a visible stop control or continue while focus is inside

### Performance

IntersectionObserver stops animation offscreen; visibilitychange stops hidden-tab work; cleanup disconnects the observer and clears the timer and listeners

### GSAP snippet

```js
const reduced = matchMedia('(prefers-reduced-motion: reduce)'); let timer; let onscreen = true; const stop = () => { clearInterval(timer); timer = undefined; }; const start = () => { stop(); if (!reduced.matches && !document.hidden && onscreen) timer = setInterval(nextSlide, 5000); }; const sync = () => reduced.matches ? (stop(), showSlide(activeIndex)) : start(); const observer = new IntersectionObserver(([entry]) => { onscreen = entry.isIntersecting; onscreen ? sync() : stop(); }); const onVisibility = () => document.hidden ? stop() : sync(); observer.observe(root); root.addEventListener('focusin', stop); root.addEventListener('pointerenter', stop); document.addEventListener('visibilitychange', onVisibility); reduced.addEventListener('change', sync); sync(); return () => { stop(); observer.disconnect(); root.removeEventListener('focusin', stop); root.removeEventListener('pointerenter', stop); document.removeEventListener('visibilitychange', onVisibility); reduced.removeEventListener('change', sync); };
```
