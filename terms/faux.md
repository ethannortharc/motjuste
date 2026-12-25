---
id: mj-e5k2gk0q
slug: faux
name:
  zh: 伪造样式（Faux）
  en: Faux bold and italic
type: visual-style
domains:
  - design/typography
definition:
  zh: 软件在缺少真字体文件时模拟出的斜体或粗体
  en: The attempt by software to emulate an italic style, bold (or other) weight, or small caps in lieu of actual font files for those variants.
checklist:
  - id: p1
    zh: 软件合成了斜体、粗体、小型大写等变体
    en: Software synthesizes an italic, bold, small caps or similar variant
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 对应的真实字体文件缺失、未安装或未加载
    en: The real font file for that variant is missing, not installed or not served
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 效果失真，如斜体变形、粗体拥挤、小型大写偏细
    en: Result looks off, such as distorted italic forms, crowded bold or lighter small caps
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: italic
    boundary:
      zh: 斜体指字体设计的真斜体，而不是软件把正体倾斜出来的
      en: Italic is a true designed italic, not an upright face slanted by software
    src: ai-draft-claude-sonnet-5-5
  - term: bold
    boundary:
      zh: 粗体指字体自带的真粗体，而不是软件加粗描边模拟的
      en: Bold weight is a real bold weight in the font, not one faked by software thickening
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: fake
    lang: en
    src: google-fonts-knowledge
  - text: pseudo
    lang: en
    src: google-fonts-knowledge
  - text: synthesized
    lang: en
    src: google-fonts-knowledge
  - text: 假斜体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 假粗体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体模拟样式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 软件硬凑的粗体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: fake bold
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: synthesized italic
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: fake italic
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Faux
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: 'Avoid faux (synthesized) italics, bolds and small caps: load the real font files for each weight and style used so the browser does not fake them.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 避免伪造样式（faux）的斜体、粗体和小型大写：为用到的每种字重和样式加载真实字体文件，不要让浏览器合成。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - italic
    - style
    - bold
    - weight
    - ordinals
    - small-caps
    - font
    - web-font
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:faux_fake_pseudo_synthesized
---

When software attempts to emulate an italic style, bold (or other) weight, ordinals, or small caps in lieu of actual font files for those variants, they’re referred to as “faux,” “fake,” “pseudo,” or “synthesized” italics (or bolds, etc.).

Typically this occurs in graphic design software when the user is attempting to use a bold weight (etc.) but doesn’t have that font installed (or activated) on their machine; or on the web where a website is attempting to render a bold weight (etc.) but isn’t actually serving that web font to end users.
