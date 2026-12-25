---
id: mj-rd4xy4ft
slug: contrast
name:
  zh: 笔画对比
  en: Stroke contrast
type: visual-style
domains:
  - design/typography
definition:
  zh: 字母笔画粗细部分之间的差异
  en: The difference between the thick and thin parts of a stroke.
checklist:
  - id: p1
    zh: 字形内的笔画有明显的粗细变化
    en: Strokes within a letterform visibly vary between thick and thin parts
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 粗细变化形成应力轴角度
    en: The thick-thin variation produces an angle of stress
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 等线字体对比低，高对比字体粗细差异强烈
    en: Monolinear faces show low contrast; high-contrast faces show strong thick-thin difference
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 大字号（展示用）通常比正文字号对比更高
    en: Display sizes typically have higher contrast than body sizes
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: monolinear
    boundary:
      zh: 等线体指笔画粗细几乎一致、对比很低的字体
      en: Monolinear describes a typeface whose strokes are nearly uniform in thickness, i.e. very low contrast
    src: ai-draft-claude-sonnet-5-5
  - term: axis
    boundary:
      zh: 轴指由笔画对比暗示的笔尖角度，而不是粗细差异本身
      en: Axis of stress is the implied pen angle resulting from stroke contrast, not the thickness difference itself
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 字体粗细反差
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 笔画粗细对比
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体的粗细变化
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字形粗细差
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: thick and thin stroke difference
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: stroke contrast in fonts
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Contrast
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: 'Use a typeface with high stroke contrast: clearly thick and thin parts within each letterform, creating a visible angle of stress. Avoid monolinear faces.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用高笔画对比（Contrast）的字体：每个字形内粗细笔画差异明显，形成清晰的应力轴角度，避免使用等线字体。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - letterform
    - stroke
    - axis
    - type
    - monolinear
    - optical-sizes
    - display
    - body
    - serif
    - sans-serif
    - variable-fonts
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:contrast
---

Contrast is the difference between the thick and thin parts of a letterform’s stroke, and creates the angle of stress within a type design. Monolinear typefaces have low stroke contrast, unlike high-contrast faces. A typical trait of a typeface with varying optical sizes is that display sizes have higher contrast than body sizes.

Serif typefaces tend to have higher contrast strokes than sans serif designs.

Contrast can be controlled and fine-tuned in variable fonts with parametric axes that adjust thick strokes (XOPQ) and thin strokes (YOPQ) independently.
