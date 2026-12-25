---
id: mj-v7y0vma4
slug: instance
name:
  zh: 实例（Instance）
  en: Variable font instance
type: visual-style
domains:
  - design/typography
definition:
  zh: 可变字体轴上的某个具体取值位置
  en: An instance of a variable font is equivalent to a font in a font family.
checklist:
  - id: p1
    zh: 可变字体轴上的某个具体位置
    en: A specific position on one or more variable font axes
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 相当于非可变字体家族中的某个字重、字宽或样式
    en: Comparable to a weight, width or style in a non-variable family
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 命名实例是字体设计师定义的固定位置，如 Recursive Light
    en: Named instances are fixed positions defined by the type designer, such as Recursive Light
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 也可选择命名实例之间的任意位置
    en: Positions between named instances can also be chosen
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: axis
    boundary:
      zh: 轴是可调节的维度（如字重），实例是轴上的具体取值
      en: An axis is an adjustable dimension like weight; an instance is a specific value along it
    src: ai-draft-claude-sonnet-5-5
  - term: variable-fonts
    boundary:
      zh: 可变字体是整个字体格式，实例只是其中一个取值位置
      en: A variable font is the whole format; an instance is one position within it
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 可变字体的某个字重
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体轴上的一个点
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 命名字重样式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 可变字体预设
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: variable font preset
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: a position on the font axis
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: named font style
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Instance
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: 'Specify a variable font instance: a particular position on the font''s axes, either a named instance like "Recursive Light" or a custom value between named ones.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 指定可变字体的实例（Instance）：即字体各轴上的某个具体位置，可以是 “Recursive Light” 这样的命名实例，也可以是命名实例之间的自定义值。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - variable-fonts
    - axis
    - weight
    - width
    - style
    - typeface
    - type-designer
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:instance
---

An instance is a position on a variable font’s axes, akin to the weights or widths or styles in non-variable fonts.

The weights and styles of a non-variable typeface can be regarded as instances, too. The difference with variable fonts is that we can access all of the styles *in between* those traditional delineations. For example, if a medium weight is too light for our needs, and a bold is too heavy, then a variable font with a weight axis lets us choose from hundreds of instances in between medium and bold.

Named instances—for example, “Recursive Light”—are fixed positions on a weight axis defined by the type designer. We can jump to this instance (and therefore position on the axis), or choose to push the slider further so that the weight sits between pre-defined named instances.
