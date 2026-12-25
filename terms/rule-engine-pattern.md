---
id: mj-47v2pgqj
slug: rule-engine-pattern
name:
  zh: 规则引擎模式
  en: Rule Engine
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 把每条业务规则做成独立对象，由引擎统一执行
  en: Represents each business rule as a separate object and has a central component evaluate them, so decision logic can change easily.
checklist:
  - id: p1
    zh: 每条规则都是独立、自包含的对象
    en: Each rule is its own self-contained object
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 由引擎持有一组规则并负责执行
    en: An engine holds a collection of rules and runs them
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 所有规则针对同一份共享上下文求值
    en: All rules evaluate against the same shared context
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 结果会列出通过和失败的规则，而不只是第一个失败
    en: Results report which rules passed and failed, not just the first failure
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 增删或调整规则顺序无需改动引擎代码
    en: Rules can be added, removed or reordered without changing the engine
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: context-object-pattern
    boundary:
      zh: 上下文对象模式只是封装请求或用户状态的载体，并不负责执行一组规则
      en: Context Object only bundles request or user state; it does not evaluate a set of rules.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Rule Engine pattern
    lang: en
    src: java-design-patterns
  - text: 规则引擎
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 把if else拆成对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 业务规则集合执行器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 规则链校验
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: business rules engine
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: replace nested if/else with rule objects
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Rule Engine pattern: implement each business rule as an independent object, and have an engine run all rules against a shared context, collecting every pass and failure. Rules must be addable, removable and reorderable without editing the engine.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用规则引擎模式（Rule Engine）：把每条业务规则实现为独立对象，由引擎针对同一份共享上下文执行全部规则，并收集所有通过与失败结果。增删或调整规则时不应修改引擎。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:rule-engine
---

Encapsulate each business rule as an independent, self-contained object and let an engine evaluate and execute a collection of those rules against a shared context, so that decision logic can grow and change without rewriting a large nested conditional block.

### In plain words

The Rule Engine pattern turns each branch of a giant if/else into its own object and hands a collection of them to an engine that runs them all against the same input, collecting which passed and which failed.

### When to use

- Decision logic is a growing set of independent conditions that would otherwise become a large, hard-to-read nested if/else.
- Rules must be added, removed, or reordered without touching the code that coordinates them.
- You need to report *all* failing conditions, not just the first one.
- Business rules deserve to be unit tested in isolation.

### Trade-offs

- Encapsulation: each rule owns one criterion.
- Extensibility: new rules are new classes; the engine is closed for modification.
- Testability: rules and the engine can be tested independently.
- Transparency: the result lists every passed and failed rule.
- Debugging a decision means tracing several small objects instead of reading one block.
- Rule ordering and conflicts must be managed deliberately when rules are not independent.
- Over-abstracting trivial logic into a rule engine adds indirection that a simple if would not.

Keywords: Business, Decoupling, Domain, Encapsulation, Extensibility
