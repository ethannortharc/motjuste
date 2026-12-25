---
id: mj-p5dsmvba
slug: scroll-reveal
name:
  zh: 滚动显现
  en: Scroll Reveal
type: motion
domains:
  - design/motion
definition:
  zh: 元素滚动进入视口时淡入或上滑出现的动效
  en: An animation where elements fade or slide into view as they enter the viewport during scrolling.
checklist:
  - id: p1
    zh: 元素滚动进入视口时触发
    en: Triggered when the element enters the viewport on scroll
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 元素从隐藏（透明度0）变为可见
    en: Element animates from hidden (opacity 0) to visible
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: y位移较小（约8–16px），观感是淡入而非滑动
    en: Small y offset (about 8–16px) so it reads as a fade, not a slide
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 时长较短（约300–400ms），缓出曲线
    en: Short duration (about 300–400ms) with a gentle ease-out
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 有无JS兜底，内容不会默认不可见
    en: Content has a no-JS fallback so it is not invisible by default
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: parallax-scroll
    boundary:
      zh: 视差滚动是各层以不同速度移动，而非元素进入时出现
      en: Parallax Scroll moves layers at different speeds rather than revealing elements on entry.
    src: ai-draft-claude-sonnet-5-5
  - term: stagger-list
    boundary:
      zh: 错峰列表强调列表项依次延迟出现，不一定由滚动触发
      en: Stagger List emphasizes sequential delayed entry of items and is not necessarily scroll-triggered.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 滚动淡入
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 滚动出现动画
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 进入视口渐显
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 滚动触发淡入
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: fade in on scroll
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: reveal on view
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Add a scroll reveal: fade each element in with a small 8–16px y offset over 300–400ms, ease-out, when it enters the viewport, with a no-JS fallback.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请添加滚动显现（Scroll Reveal）：元素进入视口时以8–16px的小位移淡入，时长300–400ms，缓出曲线，并提供无JS兜底。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:motion/scroll-reveal
---

Keywords: scroll, fade in, reveal, on view

### Trigger, duration, easing

- Trigger: scroll (viewport enter)
- Duration: 300-400ms
- Easing: power1.out

### Do

Keep the y offset small (8-16px) so it reads as a fade, not a slide

### Don't

Don't reveal below-the-fold content needed for SEO/crawlers as invisible-by-default without a no-JS fallback

### Performance

toggleActions 'play none none reverse' avoids re-triggering on every scroll direction change

### GSAP snippet

```js
gsap.from(el, { opacity: 0, y: 12, duration: 0.35, ease: 'power1.out', scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none reverse' } });
```

---

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

Keywords: scroll, slide up, staggered section, reveal

### Trigger, duration, easing

- Trigger: scroll (viewport enter)
- Duration: 400-600ms
- Easing: power2.out

### Do

Scope the ScrollTrigger to the section container so it doesn't re-scan the whole page

### Don't

Don't stagger more than ~8 children; beyond that the last items feel laggy

### Performance

Set scroller/markers: false in production; markers is dev-only

### GSAP snippet

```js
gsap.from(el.children, { opacity: 0, y: 24, duration: 0.5, stagger: 0.08, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
```

---

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

Keywords: scroll, pin, scrub, storytelling, scrollytelling

### Trigger, duration, easing

- Trigger: scroll (continuous scrub)
- Duration: tied to scroll position
- Easing: none (scrub-driven)

### Do

Use scrub: true or a small number (0.5-1.5) instead of instant jumps so it feels tied to the scrollbar

### Don't

Don't pin more than 1-2 sections per page; excessive pinning fights native scroll feel and hurts mobile UX

### Performance

Pinning forces layout reflow; test on mid-tier mobile devices, not just desktop

### GSAP snippet

```js
gsap.timeline({ scrollTrigger: { trigger: section, start: 'top top', end: '+=150%', scrub: 1, pin: true } }).from('.headline', { opacity: 0, y: 40 }).to('.bg-layer', { yPercent: -20 }, '<');
```
