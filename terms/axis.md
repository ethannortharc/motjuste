---
id: mj-zvpcs2xe
slug: axis
name:
  zh: 轴
  en: Axis of stress
type: visual-style
domains:
  - design/typography
definition:
  zh: 字形笔画的倾斜方向，像笔尖书写的角度
  en: The angle of the “pen” in a letterform, usually implied by the contrast of a stroke.
checklist:
  - id: p1
    zh: 指字形笔画的方向
    en: Refers to the direction of strokes in a letterform
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 可由笔画粗细对比推断
    en: Implied by the contrast of thick and thin parts
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 倾斜轴对应宽头笔，垂直轴对应尖头笔
    en: Slanted axis suggests broad-nibbed pen; vertical suggests pointed pen
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 低对比字体可能看不出轴
    en: Low-contrast faces may have no visible axis
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: contrast
    boundary:
      zh: 对比度指笔画粗细之差，轴是由此推断出的笔的角度
      en: Stroke contrast is the thick-thin difference of a stroke; axis is the pen angle inferred from it.
    src: ai-draft-claude-sonnet-5-5
  - term: stroke
    boundary:
      zh: 笔画是构成字符的线条本身，轴是这些线条的方向
      en: Letterform stroke is the line that forms a character; axis is its direction.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 字体轴线
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 笔画倾斜角度
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体重心方向
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 可变字体轴
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: stress angle of a typeface
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: variable font axis
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Axis
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: 'Describe the typeface''s axis: the pen angle implied by stroke contrast, slanted for broad-nibbed pen styles or vertical for pointed pen styles. Low-contrast sans serifs may show no visible axis.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 说明字体的轴（Axis）：即由笔画粗细对比隐含的笔的角度，倾斜表示宽头笔风格，垂直表示尖头笔风格。低对比无衬线体可能看不出轴。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - type-designer
    - stroke
    - letterform
    - handwriting
    - typeface
    - contrast
    - sans-serif
    - variable-fonts
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:axis_in_type_design
---

In type design, the axis usually refers to the direction of the stroke in a letterform, often taking inspiration from (or making direct reference to) how letterforms might appear if drawn with a pen. Letterforms with slanted axes are informed by writing with a broad-nibbed pen (translation), while letterforms with vertical axes are informed by writing with a pointed pen (expansion). This is the basis of Gerrit Noordzij’s theory and eponymous cube.

It’s possible to infer the axis (or axes) in a typeface’s design by the contrast of the thick and thin parts of a stroke; therefore, low-contrast typefaces (i.e., most sans serifs) don’t necessarily have a visible axis.

---

*From [Google Fonts Knowledge](https://fonts.google.com/knowledge/glossary) (CC-BY-SA-4.0)*

In variable fonts, “axis” usually refers to a single aspect of a typeface’s design that can be altered by the user.

Common axes include Italic, Optical Size, Slant, Weight, and Width, all five of which are registered (defined) in the OpenType file format specification.

However, any property of a typeface’s design can be mapped to an axis—the choice is up to the type designer. Using axes is always possible in CSS via the font-variation-settings attribute, while Weight can be controlled by font-weight, Width can be controlled by font-stretch, and Optical Size is automatically applied by font-optical-sizing.
