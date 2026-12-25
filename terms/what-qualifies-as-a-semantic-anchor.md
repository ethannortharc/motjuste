---
id: mj-yghcrfyj
slug: what-qualifies-as-a-semantic-anchor
name:
  zh: 语义锚点的光谱
  en: The Spectrum of Semantic Anchors
type: methodology
domains:
  - ai/prompting
definition:
  zh: 判断一个词能否作为语义锚点的标准与程度
  en: A way to judge how well a term works as a semantic anchor in a prompt, treating anchoring strength as a spectrum.
checklist:
  - id: p1
    zh: 该词有可陈述的、公认的明确定义
    en: The term has a clear, agreed definition that can be stated
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 提到它能稳定唤起模型中对应的知识
    en: Naming it reliably activates the intended body of knowledge in the model
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 其质量按程度判断，而非简单的是或否
    en: Its quality is judged on a spectrum, not as yes or no
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 什么算语义锚点
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 语义锚点标准
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 好锚点的判断
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 提示词锚点质量
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: what counts as a semantic anchor
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: semantic anchor criteria
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Before using a term as a semantic anchor, check where it sits on the spectrum: does it have a clear definition, and does naming it reliably activate the intended knowledge? Prefer strong anchors and add short clarification for weak ones.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 在把某个术语当作语义锚点（Semantic Anchor）前，先判断它在光谱上的位置：是否有清晰定义，提到它是否能稳定唤起目标知识？优先选用强锚点，弱锚点则补充简短说明。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:what-qualifies-as-a-semantic-anchor
---

Keywords: semantic anchor, meta, criteria, quality, anchor definition, activation
