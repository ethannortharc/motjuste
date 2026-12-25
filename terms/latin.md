---
id: mj-5p62g0bz
slug: latin
name:
  zh: 拉丁字母
  en: Latin script
type: visual-style
domains:
  - design/typography
definition:
  zh: 全球使用最广的文字系统，也常指占位文本
  en: The writing system used by most of the world's languages, including English, with the familiar A-to-Z letters and their variants.
checklist:
  - id: p1
    zh: 是基于拉丁字母的文字系统，是世界上使用最广的文字
    en: Is a writing system based on the Latin alphabet, the most widely used script in the world
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 除 A 到 Z 外，还包括各语言需要的大量带变音符号的字母和附加字母（如 é、ß、ø、ł、ş）
    en: Besides A to Z it includes many accented and extra letters (é, ß, ø, ł, ş) that individual languages need
    src: ai-draft-claude-opus-5-5
  - id: p3
    zh: 字体覆盖范围不一：基本拉丁字母够英语用，越南语、波兰语、土耳其语等需要扩展拉丁字母
    en: 'Font coverage varies: basic Latin is enough for English, while languages such as Vietnamese, Polish or Turkish need extended Latin'
    src: ai-draft-claude-opus-5-5
  - id: p4
    zh: 有时也泛指占位文本
    en: Sometimes used loosely to mean placeholder copy
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: script
    boundary:
      zh: 文字指文字的书写体系这一泛称，拉丁字母只是其中一种
      en: Writing script is the general notion of a visual representation of speech; Latin script is just one specific script.
    src: ai-draft-claude-sonnet-5-5
  - term: cjk
    boundary:
      zh: 中日韩文字是中文、日文、韩文书写系统的合称，和拉丁字母是不同的书写系统
      en: CJK scripts is the collective name for Chinese, Japanese and Korean writing systems, not Latin script.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 英文字母
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 罗马字母
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 西文字母
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: ABC 字母
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Roman alphabet
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Western alphabet
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: A-Z letters
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Latin
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: Use Latin script (the Latin alphabet) for this text, with distinct uppercase and lowercase forms. Don't treat “Latin” as placeholder copy unless I ask for it.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 这段文字使用拉丁字母（Latin script），区分大小写。除非我明确要求，不要把“Latin”当作占位文本。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - text
    - uppercase-lowercase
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
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:latin
---

In typography, “Latin script” refers to the most widely adopted writing system in the world (and is also often used as a term to mean placeholder copy).

Roman inscriptions from the 6th century BC are the first recorded uses of the Latin alphabet, which itself was an adaptation (likely during the 7th century BC) of the Etruscan alphabet. The Y and Z characters were adopted from the Greek alphabet for borrowed Greek words, and additional characters were added over time.

The original version of the Latin alphabet contained only uppercase forms. Lowercase letters were based on cursive handwriting. They were first used during the 1st century BC to the 3rd century AD as “Old Roman Cursive,” before developing into “New Roman Cursive” from approximately the 3rd and 7th centuries AD.
