---
id: mj-0976rw3y
slug: transitional
name:
  zh: 过渡体（Transitional）
  en: Transitional serif
type: visual-style
domains:
  - design/typography
definition:
  zh: 对比较高、轴线直立、结构规整的衬线字体类别
  en: A historical classification for typefaces that reference elements of human penmanship, but do so in a more ordered and structured form.
checklist:
  - id: p1
    zh: 像人文体一样参照手写，但更有秩序、更规整
    en: References penmanship like Humanist faces, but in a more ordered, structured form
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 笔画粗细对比通常比人文体更高
    en: Usually has higher stroke contrast than Humanist faces
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 轴线更接近直立
    en: Has a more upright axis
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 字形更对称
    en: Shows more symmetry in letterforms
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 点名具体的过渡体，例如 Baskerville、Merriweather 或 PT Serif
    en: Specific transitional faces are named, for example Baskerville, Merriweather or PT Serif
    src: ai-draft-claude-opus-5-5
confusables:
  - term: humanist
    boundary:
      zh: 人文主义体源自罗马铭文和手写，对比较低、轴线倾斜，结构不如过渡体规整
      en: Humanist typeface draws on Roman lettering and handwriting, with lower contrast and a slanted axis, less structured than Transitional serif.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Neo-classical
    lang: en
    src: google-fonts-knowledge
  - text: 新古典衬线体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 过渡衬线
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 介于老式和现代之间的衬线
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 高对比直轴衬线
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: neoclassical serif
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Transitional
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: Use a Transitional serif typeface such as Merriweather or PT Serif. It should show higher stroke contrast, a more upright axis and more symmetry than Humanist faces.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用过渡体（Transitional）衬线字体，如 Merriweather 或 PT Serif。笔画对比应高于人文体，轴线更直立，字形更对称。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - classification
    - typeface
    - humanist
    - stroke
    - contrast
    - axis
tasks:
  - id: visual-style/typeface-choice
    prompt: 'Choose the typefaces for the website of an architecture studio, and write the CSS font stacks and type scale, with a short comment on why you chose them. Typeface choice: {{term}}. Reply with the code only.'
    output: code
    zh: 给一家建筑事务所的网站选字体，写出 CSS 字体栈和字号阶梯，并简短注释理由，字体选择：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:transitional_neo_classical
---

Transitional or Neo-classical (sometimes stylized as Neoclassical) is a historical classification for typefaces that reference elements of human penmanship—à la Humanist faces. But they do so in a more ordered and structured form, usually with a higher stroke contrast, a more upright axis, and more symmetry. Didone (or Modern) faces are often interchangeable with this grouping, too, although they usually exhibit an even greater stroke contrast.

It’s important to note that, like all historical classifications, transitional typefaces that fit this style don’t necessarily come from this period in history. Examples of transitional typefaces include Merriweather, PT Serif, and—on the Didone end of the spectrum—Playfair Display.
