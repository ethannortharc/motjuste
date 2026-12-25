---
id: mj-k91ywm44
slug: before-after-transformation
name:
  zh: 前后对比展示
  en: Before-and-after comparison
type: ui-pattern
domains:
  - design/landing
definition:
  zh: 用滑块并排展示使用前后变化的落地页版块
  en: A landing page section that shows the state before and after using a product, often with a comparison slider.
checklist:
  - id: p1
    zh: 对同一对象呈现使用前与使用后的状态
    en: Shows the same subject in a before state and an after state
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 两种状态直接并置，常用滑块或切换
    en: The two states are directly juxtaposed, often via a slider or toggle
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: “前”明显逊于“后”（如灰暗对鲜明）
    en: Before looks visibly worse than after (muted vs vibrant)
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 差异具体可见，如画面变化或指标
    en: The difference is concrete, such as a visual change or a metric
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 是页面中的一个区块，而非多产品对比
    en: It is a section on a page, not a full multi-product comparison
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 前后对比滑块
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 效果对比图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 拖动对比图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 使用前后对比
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: before and after slider
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: image comparison slider
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: results comparison section
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Before-After Transformation
    lang: en
    src: ui-ux-pro-max
  - text: 前后对比转化
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Build a Before-After Transformation section: a muted/grey ''before'' versus vibrant ''after'' comparison slider with arrow buttons and keyboard steps, followed by specific results and a CTA. Reduced motion removes the reveal animation.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 做一个前后对比转化（Before-After Transformation）版块：用灰暗的“之前”与鲜艳的“之后”对比滑块，支持箭头按钮和键盘操作，之后接具体成果和行动按钮。减少动效时去掉揭示动画。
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
upstream_key: ui-ux-pro-max:landing/before-after-transformation
---

Keywords: before-after, transformation, results, comparison, accessible drag interaction, drag single pointer alternative, keyboard drag alternative

### Section order

Hero (problem state) > Transformation slider/comparison > How it works > Results CTA

### Primary CTA placement

After transformation reveal + Bottom

### Color strategy

Contrast: muted/grey (before) vs vibrant/colorful (after). Success green for results.

### Recommended effects

Slider comparison interaction, before/after reveal animations, result counters, testimonial videos

### Conversion

Visual proof of value. Measure the outcome with product-specific analytics. Real results. Specific metrics. Guarantee offer. Provide arrow buttons and keyboard steps so dragging is not required. Arrow buttons and keyboard steps expose the same final before/after positions; reduced motion removes reveal animation.

### Implementation checklist

- Section order runs hero (problem state), comparison slider, how it works, results CTA
- Before state is muted/grey and after state is vibrant/colorful
- Comparison slider lets users reveal before and after
- Arrow buttons and keyboard steps reach the same positions, so dragging is not required
- Shows real, specific results such as metrics or counters
- CTA placed after the reveal and at the bottom; reduced motion removes reveal animation
