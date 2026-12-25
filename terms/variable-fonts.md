---
id: mj-c3qa45m4
slug: variable-fonts
name:
  zh: 可变字体
  en: Variable Fonts
type: visual-style
domains:
  - design/typography
definition:
  zh: 一个字体文件里可连续调节粗细宽度等的字体
  en: A relatively new format that allows one font to contain multiple variations, which can then be manipulated by the end user.
checklist:
  - id: p1
    zh: 单个字体文件包含多种样式变化
    en: One font file contains multiple stylistic variations
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 变化由轴控制，如字重、字宽、光学尺寸
    en: Variations are controlled by axes such as weight, width, optical size
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每个轴有最小值、默认值和最大值
    en: Each axis has a minimum, default and maximum value
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 各轴取值组合成一个实例，相当于传统静态字体样式
    en: Combined axis values define an instance, like a static font style
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 基于 OpenType Font Variations 格式
    en: Built on OpenType Font Variations
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: opentype
    boundary:
      zh: OpenType 是更大的字体技术格式，可变字体只是其中的扩展
      en: OpenType is the broader font format; variable fonts are one extension within it.
    src: ai-draft-claude-sonnet-5-5
  - term: axis
    boundary:
      zh: 轴在这里是可变字体中一个可调的维度，不是字形的笔画角度
      en: Axis of stress is one adjustable dimension inside a variable font, a component rather than the whole format.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 可调粗细的字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 一个文件多种字重
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 变量字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 滑块调字重的字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: font with adjustable weight slider
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: one font file many weights
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: OpenType Font Variations
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a variable font (OpenType Font Variations): a single font file whose axes, such as weight, width and optical size, are adjusted continuously within their min and max values via font-variation-settings.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用可变字体（Variable Fonts，OpenType Font Variations）：单个字体文件，通过字重、字宽、光学尺寸等轴在最小值与最大值之间连续调节。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - font
    - opentype
    - font-format
    - weight
    - width
    - style
    - optical-sizes
    - axis
    - instance
    - point-size
tasks:
  - id: visual-style/type-system
    prompt: 'Write the HTML and CSS for the type system of a product marketing page whose headings change on hover. You may load fonts from Google Fonts. Typography: {{term}}. Reply with the code only.'
    output: code
    zh: 写标题悬停会变化的产品宣传页的文字系统的 HTML 和 CSS，可以用 Google Fonts，排版：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:variable_fonts
---

Variable fonts—or, more specifically, OpenType Font Variations—are a relatively new font format introduced in 2016 that allow one font file to contain multiple stylistic variations, and thus break down the strict delineations of “traditional” (static) fonts. Weight, width, style, optical size, etc. can then be manipulated by the designer or adjusted based on contextual rules.

The variables within variable fonts are controlled by axes. Any aspect of the type design can be assigned to a user-controllable axis by the type designer. Each axis has a single value at any one time. Each axis starts from a default value and can go down to a minimum and up to a maximum value. Axes names and ranges (minimum, default, and maximum values) are font specific. Axes values are all combined to define an instance, equivalent to a “traditional” (static) font style.
