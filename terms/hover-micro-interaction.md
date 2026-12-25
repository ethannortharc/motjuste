---
id: mj-6dv48rh7
slug: hover-micro-interaction
name:
  zh: 悬停微交互
  en: Hover Micro-interaction
type: motion
domains:
  - design/motion
definition:
  zh: 鼠标悬停时元素出现的细微动画反馈
  en: A brief, subtle animation triggered when the pointer hovers over an element, giving feedback such as a small lift or opacity change.
checklist:
  - id: p1
    zh: 由鼠标悬停触发
    en: Triggered by pointer hover
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 时长较短，约150到300毫秒，使用ease-out缓动
    en: Short duration, about 150-300ms, with an ease-out curve
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 位移很小，按钮不超过2px
    en: Small displacement, under 2px for buttons
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 只动画transform和opacity，不改宽高边距
    en: Animates only transform and opacity, not layout properties
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 鼠标离开时有对应的反向动画
    en: A matching reverse animation runs on mouse leave
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: micro-interactions
    boundary:
      zh: 微交互是更宽泛的类别，包含点击、加载等各种触发，不限于悬停
      en: Micro-interactions is the broader category covering any trigger such as click or loading, not only hover
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 鼠标悬停动效
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: hover动画
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 悬浮反馈效果
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按钮悬停上浮
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: hover animation
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: button hover effect
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: hover feedback
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Add a hover micro-interaction: 150-200ms ease-out, under 2px lift or a slight opacity change, animating only transform/opacity, with a reverse tween on mouseleave.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 添加悬停微交互（Hover Micro-interaction）：150到200毫秒ease-out，上浮不超过2px或轻微透明度变化，只动画transform和opacity，鼠标离开时反向还原。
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
upstream_key: ui-ux-pro-max:motion/hover-micro-interaction
---

Keywords: hover, button, opacity, lift, press feedback

### Trigger, duration, easing

- Trigger: hover
- Duration: 150-200ms
- Easing: power1.out

### Do

Keep displacement under 2px so it reads as feedback not motion

### Don't

Don't animate layout-affecting props (width/height/margin) on hover

### Performance

Runs on transform/opacity only so it stays on the compositor thread

### GSAP snippet

```js
gsap.to(el, { y: -1, opacity: 0.9, duration: 0.15, ease: 'power1.out' });
```

---

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

Keywords: hover, card, scale, tilt, cursor feedback

### Trigger, duration, easing

- Trigger: hover
- Duration: 200-300ms
- Easing: power2.out

### Do

Pair with a matching mouseleave tween that reverses the same properties

### Don't

Don't leave the hover state stuck if the pointer leaves fast; always attach the reverse tween

### Performance

quickTo() avoids GC churn on lists with 20+ hoverable cards

### GSAP snippet

```js
gsap.to(el, { y: -4, scale: 1.02, boxShadow: '0 12px 24px rgba(0,0,0,0.12)', duration: 0.25, ease: 'power2.out' });
```

---

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

Keywords: hover, magnetic, cursor follow, 3d tilt, removable event listener cleanup

### Trigger, duration, easing

- Trigger: hover + mousemove
- Duration: 300-500ms
- Easing: elastic.out(1,0.4)

### Do

Clamp the pull strength (e.g. * 0.3) so the element never fully leaves its hit box

### Don't

Don't apply magnetic effect to more than 1-2 focal elements per screen; it becomes noisy

### Performance

Use will-change: transform on the target element for smoother compositing

### GSAP snippet

```js
const onPointerMove = (e) => { const r = el.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.3); yTo((e.clientY - r.top - r.height / 2) * 0.3); }; el.addEventListener('pointermove', onPointerMove); return () => el.removeEventListener('pointermove', onPointerMove);
```
