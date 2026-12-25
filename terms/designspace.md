---
id: mj-g7twky5c
slug: designspace
name:
  zh: 设计空间（Designspace）
  en: Font designspace
type: visual-style
domains:
  - design/typography
definition:
  zh: 由可变字体各轴构成、决定字体外观变化的坐标空间
  en: A system specified during the type design process that controls how a variable font’s appearance changes, via interpolation from the master designs.
checklist:
  - id: p1
    zh: 在字体设计阶段就已定义
    en: Specified during the type design process
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 决定调整变化轴时可变字体外观如何变化
    en: Controls how a variable font's appearance changes as axes are adjusted
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 通过母版之间的插值和字形替换实现变化
    en: Uses interpolation from master designs and glyph substitution
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 每个变化轴对应设计空间的一个维度
    en: Each variation axis is one dimension of the designspace
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 每组不同的轴值对应唯一位置，产生唯一实例
    en: Each distinct set of axis values is a unique location yielding a unique instance
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: variable-fonts
    boundary:
      zh: 可变字体是包含多种变体的字体文件，设计空间是定义其变化范围的系统
      en: Variable fonts are the font files holding the variations; a designspace is the system defining how they vary.
    src: ai-draft-claude-sonnet-5-5
  - term: instance
    boundary:
      zh: 实例是设计空间中某一个具体位置对应的字体样式
      en: An instance is the single font style at one specific location in the designspace.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 字体变化坐标空间
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 可变字体的轴空间
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字重字宽组合空间
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体插值空间
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: design space of variable font
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: font axes space
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Designspace
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: 'Define a designspace for the variable font: one dimension per variation axis (e.g. Weight and Width), with masters at the extremes and interpolation between them. Each unique set of axis values is a location that yields one instance.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 为可变字体定义设计空间（Designspace）：每个变化轴（如字重和字宽）对应一个维度，在边界处设置母版并在其间插值。每组唯一的轴值对应一个位置，产生一个实例。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - type
    - variable-fonts
    - masters
    - glyph
    - axis
    - instance
    - parametric-font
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
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:designspace
---

A designspace (sometimes written as “design space”) is a system specified during the type design process that controls how a variable font’s appearance changes, via interpolation from the master designs and glyph substitution, as its variation axes are adjusted.

Each variation axis can be conceived as a dimension in the font’s designspace, so each distinct set of axis values implies a unique location in the designspace, and each unique location results in a unique instance. For example, a variable font with Weight and Width axes has a two-dimensional designspace, containing all variants of Weight and Width. Some advanced variable fonts, such as parametric fonts, have 10 or more axes; therefore they have designspaces of 10 or more dimensions.
