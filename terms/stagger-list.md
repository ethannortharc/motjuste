---
id: mj-y65706cy
slug: stagger-list
name:
  zh: 列表错峰入场
  en: Stagger List
type: motion
domains:
  - design/motion
definition:
  zh: 列表项依次错开时间逐个淡入的入场动画
  en: An entrance animation where list or grid items appear one after another with a small delay between each.
checklist:
  - id: p1
    zh: 各项按顺序依次入场，每项之间有小的延迟
    en: Items animate in sequence with a small per-item delay
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 超过10项的列表，每项错峰约0.02-0.04秒，不超过0.1秒
    en: Per-item stagger is about 0.02-0.04s for lists longer than 10 items, never over 0.1s
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 单项时长约250-350毫秒，在加载或滚动时触发
    en: Duration is about 250-350ms per item, triggered on load or scroll
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 每项带轻微位移淡入，如透明度0、纵向偏移8px
    en: Each item fades in with a slight offset, e.g. opacity 0 and y 8px
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 虚拟列表中只对已挂载的项做动画
    en: In virtualized lists, only mounted items are animated
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: scroll-reveal
    boundary:
      zh: 滚动显现由滚动进入视口触发，元素可单独出现；错峰列表强调多项之间的依次延迟
      en: Scroll Reveal is triggered by elements entering the viewport and can apply to single elements, while stagger list is about sequential delays between many items.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 列表依次出现
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 逐项淡入
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 错开入场动画
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 一个接一个出现
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 瀑布式入场
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: staggered list animation
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: items appear one by one
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: cascading entrance
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Add a stagger list entrance: items fade in with a slight upward offset (opacity 0, y 8px) over about 300ms with power1.out easing. Keep the per-item delay at 0.02-0.04s, never above 0.1s, and animate only mounted items in virtualized lists.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 添加列表错峰入场（stagger list）：各项带轻微上移（透明度0、y 8px）淡入，时长约300毫秒，缓动用 power1.out。每项延迟0.02-0.04秒，不超过0.1秒，虚拟列表只对已挂载项做动画。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: motion/search-results
    prompt: 'Create one self-contained HTML file (inline CSS and JavaScript, no external assets) with a list of 20 search results that appears when the user presses Search. Motion direction: {{term}}. Reply with the HTML only.'
    output: html
    zh: 用一个自包含的 HTML 文件做按下搜索后出现的 20 条搜索结果，动效方向：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:motion/stagger-list
---

Keywords: list, stagger, cards, grid entrance

### Trigger, duration, easing

- Trigger: load or scroll
- Duration: 250-350ms
- Easing: power1.out

### Do

Keep per-item stagger delay small (0.02-0.04s) for lists longer than 10 items

### Don't

Don't stagger by more than 0.1s per item on long lists; total reveal time becomes sluggish

### Performance

For virtualized lists, only animate items currently mounted in the DOM

### GSAP snippet

```js
gsap.from('.list-item', { opacity: 0, y: 8, duration: 0.3, stagger: 0.03 });
```

---

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

Keywords: grid, bento, cards, staggered scale

### Trigger, duration, easing

- Trigger: load or scroll
- Duration: 300-450ms
- Easing: back.out(1.4)

### Do

Combine with from: 'center' for a bento-grid layout to draw the eye inward first

### Don't

Don't use back.out on dense data tables; the overshoot reads as sloppy on informational UI

### Performance

Group DOM writes; avoid interleaving layout reads (getBoundingClientRect) between staggered tweens

### GSAP snippet

```js
gsap.from('.grid-item', { opacity: 0, scale: 0.92, y: 16, duration: 0.4, stagger: { each: 0.06, from: 'start', grid: 'auto' }, ease: 'back.out(1.4)' });
```

---

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

Keywords: stagger, wave, text reveal, split text

### Trigger, duration, easing

- Trigger: load or scroll
- Duration: 400-700ms
- Easing: expo.out

### Do

Revert SplitText on unmount/cleanup (split.revert()) to restore original text nodes for accessibility tools

### Don't

Don't split-animate long paragraphs; reserve for short headlines (under ~8 words)

### Performance

Splitting text creates one element per character; keep it to headline-length copy only for DOM size

### GSAP snippet

```js
const split = new SplitText(headline, { type: 'chars' }); gsap.from(split.chars, { opacity: 0, y: 20, rotateX: -40, duration: 0.6, stagger: 0.015, ease: 'expo.out' });
```
