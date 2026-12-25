---
id: mj-334n3j59
slug: licensing
name:
  zh: 字体授权
  en: Font licensing
type: visual-style
domains:
  - design/typography
definition:
  zh: 获得字体使用许可及其使用条款的过程
  en: In typography, the process of obtaining a font license by a user.
checklist:
  - id: p1
    zh: 有授权文件说明字体文件可做与不可做的事
    en: A license document states what users can and cannot do with the font files
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 条款由字体厂商制定
    en: Terms are set by the type foundry
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 付费和免费字体都有授权
    en: Applies to both paid and free fonts
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 费用取决于使用规模或类型，如桌面用户数
    en: Price depends on volume or kind of usage, such as number of desktop users
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: type-foundry
    boundary:
      zh: 字体厂商是发布字体并制定授权条款的机构，不是授权本身
      en: A type foundry is the organization that publishes fonts and sets the terms, not the licensing itself.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 字体版权
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体购买
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体商用许可
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体使用协议
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: font license
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: buying fonts legally
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: font usage rights
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Licensing
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: 'Check font licensing: confirm each font has a license from its type foundry that permits the intended use, and keep a copy of it.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 检查字体授权（Licensing）：确认每款字体都有字体厂商提供的、允许当前用途的许可，并保留一份授权文件。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - type-foundry
    - font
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
upstream_key: google-fonts-knowledge:licensing
---

In typography, licensing refers to the terms of use and redistribution that are decided by a type foundry, as well as the process of obtaining a license by a user.

The license itself is a document that explicitly states what users can and can’t do with the font files. Whether fonts are sold or given away for free, each has an associated license (and you *should* have a copy of the license for each font you have a copy of.) When you use a font, that implies you've agreed to those license terms.

Generally speaking, “licensing type” or “licensing fonts” refers to the purchasing process of obtaining legitimate copies of a retail font. It doesn’t change the number of font files that are provided at the point of sale; the license purchased (and therefore total cost of the transaction) relates to the volume or kind of usage permitted, such as the number of desktop users who can install the files, the number of unique visitors a website can serve the web font files to, or the ways the fonts can be embedded within an app.
