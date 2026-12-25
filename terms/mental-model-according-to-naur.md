---
id: mj-2qn6dmse
slug: mental-model-according-to-naur
name:
  zh: 编程即理论构建（Naur）
  en: Programming as Theory Building (Naur)
type: methodology
domains:
  - engineering/workflow
definition:
  zh: 程序真正存在于开发者脑中的理解里
  en: Peter Naur's view that programming is building a shared theory of why the system is shaped as it is, not just writing code.
checklist:
  - id: p1
    zh: 主张真正的程序是开发者头脑中的理论，而非源代码或文档
    en: Claims the real program is the theory held in developers' minds, not the source code or documentation.
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 该理论解释系统为何如此成形：它如何对应现实，以及为何放弃其他方案
    en: 'The theory explains why the system is shaped as it is: how it maps to the world and why alternatives were rejected.'
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 认为代码和文档无法完整承载理论，它只能通过人与人的共同工作来传递
    en: Holds that code and documents cannot fully carry the theory. It passes on only through people working together.
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 预言原团队离开后，即使代码仍在，程序也会衰亡；仅凭代码无法复活
    en: Predicts that when the original team leaves, the program decays even though the code remains, so revival of a dead program is not possible by code alone.
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 出自 Peter Naur 1985 年论文《编程即理论构建》
    en: Comes from Peter Naur's 1985 essay "Programming as Theory Building".
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: adr-according-to-nygard
    boundary:
      zh: ADR 记录单个架构决策，Naur 的理论则是对系统为何如此成形的整体理解
      en: ADRs record individual architecture decisions; Naur's theory is the overall understanding of why the system is shaped as it is.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Mental Model according to Naur
    lang: en
    src: semantic-anchors
  - text: 写程序就是建立理论
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 程序存在于脑子里
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Naur 心智模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 编程即理解系统
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: programming as theory building
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: program lives in developers' heads
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Naur theory of programming
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Naur''s Programming as Theory Building: treat the developers'' shared understanding of why the system is built this way as the real program. Document intent and reasoning, not just code, and share it through collaboration.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用 Naur 的“编程即理论构建”（Programming as Theory Building）：把开发者对系统为何如此设计的共同理解视为真正的程序，记录意图和理由而不只是代码，并通过协作共享。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - adr-according-to-nygard
    - docs-as-code
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:mental-model-according-to-naur
---

### Core concepts

- **Theory building:** Programming is creating a mental model, not just writing code. The real program exists in developers' minds, not in the code.
- **Document the Why:** Code shows _what_ the system does. The theory captures _why_ it is built this way — the reasoning, trade-offs, and domain understanding behind the design.
- **Theory decay:** When original developers leave, the theory is lost. Written code alone cannot reconstruct it. This explains why maintenance by new teams is so difficult.
- **Complement to ADRs:** ADRs document individual architectural decisions. Theory Building goes deeper: document the overarching understanding of why the system is shaped the way it is.
- **Communication is key:** Theory must be shared through collaboration, conversation, and documentation that captures intent, not just structure.
- **Key Proponent:** Peter Naur (Turing Award winner, 1978)
- **Original Work:** "Programming as Theory Building" (1985)

### When to use

- Tell an LLM: "Document the theory behind this code according to Naur — not what it does, but why it is built this way"
- Capturing design rationale beyond individual ADRs
- Onboarding documentation that explains the mental model behind a system
- Justifying time for knowledge transfer, pair programming, and code walkthroughs
- Explaining technical debt accumulation when teams change

Keywords: theory building, Naur, programming as theory building, mental model, tacit knowledge, software maintenance
