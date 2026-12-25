---
id: mj-862hs8xr
slug: postels-law
name:
  zh: 波斯特定律（健壮性原则）
  en: Postel's Law
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 发送要严格守规范，接收要尽量宽容的设计原则
  en: A design guideline to be strict in what you produce and forgiving in what you accept, for interoperability.
checklist:
  - id: p1
    zh: 原则：发送严格合规的输出，宽容地接收输入，尽可能处理合理的情况，以最大化独立构建系统间的互操作性
    en: 'The principle: send output that conforms strictly, accept input tolerantly, so that systems built independently can work together'
  - id: p2
    zh: 保守输出：只发出格式正确、符合规范的消息，让对方无需弥补你的疏漏
    en: 'Conservative output: Emit only well-formed, specification-compliant messages so peers never have to compensate for your sloppiness'
  - id: p3
    zh: 宽松输入：容忍轻微偏差和可忽略的未知字段，而不是拒绝本可使用的消息，有助于前后向兼容
    en: 'Liberal input: Tolerate minor deviations and unknown-but-ignorable fields rather than rejecting otherwise-usable messages — supports forward/backward compatibility'
  - id: p4
    zh: 适用场景：长期存在的网络协议、公共 API、文件格式和事件模式，新旧参与方需共存并演进
    en: 'Where it shines: Long-lived network protocols, public APIs, file formats, and event schemas that must evolve while old and new participants coexist'
  - id: p5
    zh: 现代批评：过度宽容会积累未定义行为和安全风险（歧义解析、请求走私），现代做法倾向严格加显式版本管理
    en: 'The modern critique: too much tolerance piles up undefined behaviour and security risk; current advice favours strictness with explicit versions'
confusables:
  - term: design-by-contract
    boundary:
      zh: 契约式设计要求明确前置条件并拒绝违约输入，而不是宽容接收
      en: Design by Contract states explicit preconditions and rejects violating input rather than tolerating it
    src: ai-draft-claude-sonnet-5-5
  - term: semantic-versioning
    boundary:
      zh: 语义化版本是用版本号表达兼容性变化的约定，不是处理输入的宽容策略
      en: SemVer is a version-numbering convention signalling compatibility changes, not an input-tolerance strategy
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Robustness Principle
    lang: en
    src: semantic-anchors
  - text: be conservative in what you send, be liberal in what you accept
    lang: en
    src: semantic-anchors
  - text: 健壮性原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 宽进严出
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 发送保守接收宽松
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 容错接收原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Follow Postel''s Law: emit strictly well-formed, spec-compliant output, and accept input liberally by tolerating minor deviations and ignoring unknown fields. Document a tolerance boundary and pair it with explicit versioning.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 遵循波斯特定律（Postel's Law）：输出严格、格式正确且符合规范；输入宽容，容忍轻微偏差并忽略未知字段。同时记录容忍边界，并配合显式版本管理。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - solid-principles
    - semantic-versioning
    - event-driven-architecture
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:postels-law
---

### Core concepts

- **The principle:** Send strictly conforming output; accept input tolerantly, coping with anything you reasonably can — to maximize interoperability between independently built systems
- **Conservative output:** Emit only well-formed, specification-compliant messages so peers never have to compensate for your sloppiness
- **Liberal input:** Tolerate minor deviations and unknown-but-ignorable fields rather than rejecting otherwise-usable messages — supports forward/backward compatibility
- **Where it shines:** Long-lived network protocols, public APIs, file formats, and event schemas that must evolve while old and new participants coexist
- **The modern critique:** Excessive tolerance accumulates undefined behaviour and security risk (ambiguous parsing, smuggling); contemporary guidance favours strictness plus explicit versioning. Apply with a documented tolerance boundary, not blanket leniency

### When to use

- Designing protocol, API, or event-schema contracts that must evolve
- Deciding how strictly a parser/validator should reject input
- Reasoning about forward/backward compatibility and graceful degradation

### When not to use

- Security-sensitive parsing where ambiguity is dangerous — prefer strict validation
- Internal interfaces under one team's control, where strictness catches bugs earlier

### Criticism and later changes

- Eric Allman, "The Robustness Principle Reconsidered" (ACM Queue, 2011) — decades of liberal acceptance bred de-facto protocol forks and security holes; tolerance that was meant to be transitional became permanent
- RFC 9413, "Maintaining Robust Protocols" (Thomson & Schinazi, IETF, 2023) — formal IETF guidance that blanket liberality harms protocol ecosystems over time; ambiguous tolerance enables interoperability failures and attacks such as request smuggling
- Alternative named in the discourse: active protocol maintenance with strict parsing and explicit versioning ("fail fast") instead of silently accepting malformed input

### Key proponents

Jon Postel (RFC 760/761, 1980, in the context of TCP/IP)

Keywords: postels-law, robustness-principle, interface-design, validation, interoperability
