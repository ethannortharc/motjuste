---
id: mj-0zn4h9q2
slug: parallax-scroll
name:
  zh: 视差滚动
  en: Parallax Scroll
type: motion
domains:
  - design/motion
definition:
  zh: 滚动时背景与前景以不同速度移动，营造层次感
  en: A scroll-driven effect where background and foreground layers move at different speeds to create a sense of depth.
checklist:
  - id: p1
    zh: 由滚动持续触发，动画与滚动位置绑定
    en: Triggered continuously by scroll, with motion tied to scroll position
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 各图层速度不同，位移幅度较小（如 yPercent 5-15）
    en: Layers move at different speeds (small offset, e.g. yPercent 5-15)
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 使用线性缓动（scrub），而非曲线缓动
    en: Linear easing (scrub) rather than eased curves
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 不作用于正文文字
    en: Not applied to body copy
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: '仅在视差图层上使用 will-change: transform'
    en: 'will-change: transform only on the parallax layer'
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: scroll-reveal
    boundary:
      zh: 滚动显现是元素滚动进入视口时出现，而不是图层持续以不同速度移动
      en: Scroll Reveal makes elements appear as they enter the viewport, rather than moving layers continuously at different speeds
    src: ai-draft-claude-sonnet-5-5
  - term: parallax-storytelling
    boundary:
      zh: 视差叙事是用视差串联叙事的整页视觉风格，而非单个滚动动效
      en: Parallax Storytelling is a whole-page narrative style built on parallax, not a single scroll effect
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 背景滚得比前景慢
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 滚动层次错位效果
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 滚动时背景慢半拍
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 视差效果
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: background scrolls slower than foreground
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: parallax effect
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Add a Parallax Scroll effect: move the background layer slower than the foreground, tied to scroll position with linear easing (scrub) and a small offset (yPercent 5-15). Don''t apply it to body text.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 添加视差滚动（Parallax Scroll）效果：背景层比前景层移动得慢，动画与滚动位置绑定，使用线性缓动（scrub），位移较小（yPercent 5-15），不要作用于正文文字。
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
upstream_key: ui-ux-pro-max:motion/parallax-scroll
---

Keywords: parallax, background, depth, scroll speed

### Trigger, duration, easing

- Trigger: scroll (continuous)
- Duration: tied to scroll position
- Easing: linear (scrub)

### Do

Keep the yPercent delta small (5-15) so foreground and background never desync distractingly

### Don't

Don't parallax body copy; it hurts reading comfort and can trigger motion sickness

### Performance

will-change: transform on the parallax layer only; remove it after scroll settles to free GPU memory

### GSAP snippet

```js
gsap.to('.bg-layer', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: section, scrub: true } });
```

---

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

Keywords: multi-layer parallax, depth, hero background

### Several layers

Trigger, duration and easing stay as above; each layer gets a speed of its own.

### Do

Vary speed per layer (background slowest, foreground fastest) to sell the depth illusion

### Don't

Don't let parallax layers overflow their container; clip with overflow: hidden on the wrapper

### Performance

Batch all layers under one ScrollTrigger container where possible instead of one per layer

### GSAP snippet

```js
gsap.utils.toArray('.parallax-layer').forEach((layer, i) => { gsap.to(layer, { yPercent: (i + 1) * -8, ease: 'none', scrollTrigger: { trigger: layer.parentElement, scrub: 0.5 } }); });
```
