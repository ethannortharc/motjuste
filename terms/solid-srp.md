---
id: mj-b19ej500
slug: solid-srp
name:
  zh: 单一职责原则（SRP）
  en: SOLID-Single Responsibility Principle
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 一个类只负责一件事，只有一个变化原因
  en: The Single Responsibility Principle says a class should have only one responsibility, so it has just one reason to change.
checklist:
  - id: p1
    zh: 每个类或模块有一个明确的职责
    en: Each class or module has one clearly stated responsibility
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 一个类只有一个变化的原因
    en: A class has only one reason to change
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 修改一个功能不需要改动无关代码
    en: Changing one feature does not require editing unrelated code
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 单元测试只需简单准备，不受纠缠的关注点影响
    en: Unit tests need only simple setup, without tangled concerns
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: separation-of-concerns
    boundary:
      zh: 关注点分离是把整个系统按关注点拆分的更宽泛原则，不限于类
      en: Separation of Concerns is a broader principle splitting a whole system by concern, not limited to classes
    src: ai-draft-claude-sonnet-5-5
  - term: single-level-of-abstraction-principle
    boundary:
      zh: SLAP 要求函数内保持同一抽象层级，而非一个职责
      en: SLAP requires one abstraction level within a function, not one responsibility
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: SOLID Single Responsibility Principle (SRP)
    lang: en
    src: semantic-anchors
  - text: 单一功能原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 一个类只做一件事
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 职责单一
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: S原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: one class one responsibility
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: one reason to change
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Single Responsibility Principle (SRP): each class should have one clear responsibility and one reason to change, so unrelated features can be changed and tested independently.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 遵循单一职责原则（Single Responsibility Principle, SRP）：每个类只有一个明确职责和一个变化原因，使无关功能可独立修改和测试。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - solid-principles
    - separation-of-concerns
    - single-level-of-abstraction-principle
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:solid-srp
---

### When to use

- A class has multiple unrelated responsibilities
- Changes to one feature require modifying unrelated code
- Unit testing requires complex setup due to tangled concerns

Keywords: SOLID, design principle, SRP, single responsibility
