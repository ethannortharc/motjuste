---
id: mj-dkg8yxfb
slug: solid-ocp
name:
  zh: 开闭原则（OCP）
  en: SOLID-Open/Closed Principle
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 对扩展开放，对修改关闭
  en: A design rule that code should let new behaviour be added by extension, without editing code that already works.
checklist:
  - id: p1
    zh: 新功能通过新增代码实现，而不是修改已有可用代码
    en: New features are added by writing new code, not editing existing working code
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 行为变化通过接口、插件或策略等抽象实现
    en: Behavior varies through abstractions such as interfaces, plugins, or strategies
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 引入新变体时已有模块保持不变
    en: Existing modules stay unchanged when a new variant is introduced
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 没有每加一种情况就要修改的 if/else 或 switch 类型判断链
    en: No growing if/else or switch chains on type that must be edited for each new case
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: solid-lsp
    boundary:
      zh: LSP 要求子类可无差别替换父类，关注继承的行为一致，而非扩展方式
      en: LSP requires subtypes to be substitutable for base types, focusing on inheritance behavior rather than how to extend
    src: ai-draft-claude-sonnet-5-5
  - term: solid-dip
    boundary:
      zh: DIP 讲高层依赖抽象而非具体实现，是实现 OCP 的手段之一
      en: DIP says depend on abstractions rather than concretions; it is one means of achieving OCP
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: SOLID Open/Closed Principle (OCP)
    lang: en
    src: semantic-anchors
  - text: 对扩展开放对修改关闭
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 加功能不改旧代码
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 开放封闭原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: O原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: open for extension closed for modification
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: extend without modifying code
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Open/Closed Principle (OCP): design the module so new behavior is added through extension (interfaces, strategies, plugins) without modifying existing working code, and avoid type-switch chains.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 遵循开闭原则（Open/Closed Principle, OCP）：通过接口、策略或插件扩展新行为，不修改已有可用代码，并避免按类型分支的 if/switch 链。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - solid-principles
    - solid-lsp
    - solid-srp
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  definition.en: ai-draft-claude-opus-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:solid-ocp
---

### When to use

- Adding new features requires modifying existing working code
- Frequent changes to a module break other parts of the system
- You need a plugin or strategy-based extension mechanism

Keywords: SOLID, design principle, OCP, open closed
