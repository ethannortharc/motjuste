---
id: mj-9s4fj29x
slug: overshoot
name:
  zh: 过冲（字体设计）
  en: Letterform overshoot
type: visual-style
domains:
  - design/typography
definition:
  zh: 圆形或尖形字符略超出基线或字高线的部分
  en: The part of a letterform that extends above or below the vertical dimensions of flatter glyphs.
checklist:
  - id: p1
    zh: 圆形或尖形字符（如“o”、“A”的顶点）略微超出平直的对齐线
    en: Round or pointed shapes (e.g. “o”, apex of “A”) extend slightly past the flat alignment lines
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 小写圆形字母略高于x高度、略低于基线
    en: Lowercase round letters rise slightly above the x-height and dip slightly below the baseline
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: “A”等大写字母顶点略高于大写字母高度
    en: Uppercase apexes like “A” rise slightly above the cap height
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 超出量很小，看上去是对齐的，而不是变大了
    en: The extension is small enough to be seen as optically aligned, not as a size difference
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 平顶平底的字母不做过冲
    en: Flat-topped and flat-bottomed letters do not overshoot
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: x-height
    boundary:
      zh: x 高度是无升降部小写字母的高度，是一条参照线，而非超出它的部分
      en: X-height is the reference height of lowercase letters without ascenders or descenders, not the part that extends past it.
    src: ai-draft-claude-sonnet-5-5
  - term: baseline
    boundary:
      zh: 基线是文字所依托的那条隐形线，过冲是圆形字形略低于它的部分
      en: Typographic baseline is the invisible line type rests on; overshoot is the part of round glyphs dipping below it.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 圆字母超出基线
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字母上下略微出头
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 光学对齐补偿
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 圆形字母多出一点
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: letters slightly past baseline
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: round letters extend beyond x-height
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Overshoot
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: 'Use overshoot in the letterforms: round characters like “o” should extend slightly above the x-height and below the baseline, and pointed ones like “A” slightly above the cap height, so they look optically aligned with flat letters.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 字形要做过冲（overshoot）：“o”等圆形字母略高于x高度、略低于基线，“A”等尖顶字母略高于大写字母高度，使其与平直字母在视觉上对齐。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - type-designer
    - letterform
    - glyph
    - latin
    - character
    - uppercase-lowercase
    - x-height
    - baseline
    - cap-height
    - typeface
    - serif
    - humanist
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
upstream_key: google-fonts-knowledge:overshoot
---

In type design, an overshoot is the part of a letterform that extends above or below the vertical dimensions of flatter glyphs. In the Latin script, common characters with overshoots incorporated into their design include the lowercase “o”, which slightly extends above the x-height and below the baseline, and the apex of the uppercase “A”, which extends above the cap height.

The purpose of these overshoots is to create the optical illusion that all letterforms are aligned, whether their tops and bottoms are angled, curved, or flat. Without overshoots, our eyes interpret these characters as appearing shorter than the rest.

In practice, there are many elements of a typeface’s design that could be considered overshoots, such as the cupped serifs present on some old style serif typefaces.
