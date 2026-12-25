---
id: mj-200q3k6w
slug: parametric-font
name:
  zh: 参数化字体
  en: Parametric font
type: visual-style
domains:
  - design/typography
definition:
  zh: 带有参数化轴的可变字体，可精细调整字形细节
  en: A variable font where one or more of its axes are parametric axes.
checklist:
  - id: p1
    zh: 本身是可变字体
    en: It is a variable font
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 含有一个或多个参数化轴
    en: Has one or more parametric axes
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 参数化轴调整具体、可度量的字形属性
    en: Parametric axes adjust detailed, measurable attributes
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 轴的数值可在不同字体间复用
    en: Axis values can be reused across fonts
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 先设字重、字宽、光学尺寸等常规轴，再用参数化轴微调
    en: Typical axes (Weight, Width, Optical Size) set first, then parametric axes fine-tune
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: variable-fonts
    boundary:
      zh: 可变字体是泛指单文件含多种变体，不一定带有参数化轴
      en: Variable fonts are any single font file containing multiple variations, not necessarily with parametric axes
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 可精细调节细节的字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 带参数轴的可变字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 可调字形细节的字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Roboto Flex那种字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: variable font with fine-tuning axes
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: font with detailed adjustable axes
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a parametric font such as Roboto Flex: set Weight, Width and Optical Size first, then adjust parametric axes only subtly to fine-tune details.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用参数化字体（Parametric font），如 Roboto Flex：先设置字重、字宽和光学尺寸，再少量调整参数化轴来微调细节。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - font
    - variable-fonts
    - axis
tasks:
  - id: visual-style/type-handbook
    prompt: 'Write a section (about 200 words) of the typography handbook of a product design team, with one concrete example and one practical rule. Topic: {{term}}. Reply with the section only.'
    output: text
    zh: 给产品设计团队的排版手册写一节（约 200 词），带一个具体例子和一条实用规则，主题：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:parametric_font
---

A parametric font is a variable font where one or more of its axes are parametric axes, such as Roboto Flex. Parametric axes adjust specific attributes of a typeface that are detailed, measurable, and have values that can be reused across fonts.

We recommended that you adjust parametric axes only after setting more typical axes like Weight, Width and Optical Size first, then using parametric axes to finesse details.

Parametric axes are sensitive instruments for fine-tuning type, and using them delicately will result in visually perfect typography – but using them bluntly can easily create unappealing type styles.
