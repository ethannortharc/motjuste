---
id: mj-5tha2j4d
slug: servant-pattern
name:
  zh: Servant 模式（仆人模式）
  en: Servant pattern
type: code-pattern
domains:
  - engineering/patterns/structural
definition:
  zh: 用一个辅助类为一组对象统一提供某项操作
  en: Provides a helper class that performs a shared operation for a group of objects without changing their own classes.
checklist:
  - id: p1
    zh: 有一个独立的 servant 类承载共用操作
    en: A separate servant class holds the shared operation
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 该操作作用于一组对象，通常类型各异
    en: The operation works on a group of objects, often of different classes
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 被服务的类保持不变，自身不实现该操作
    en: The served classes are not modified and do not implement the operation
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 目标对象以参数形式传给 servant
    en: The servant receives the target objects as parameters
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 被服务对象通常提供一个小接口供 servant 调用
    en: Served objects usually expose a small interface the servant relies on
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: strategy-pattern
    boundary:
      zh: 策略模式封装可互换的算法，由对象自己持有并调用，而非外部替一组对象执行操作
      en: Strategy pattern encapsulates interchangeable algorithms that the object itself holds and calls, rather than an outside class acting on a group of objects
    src: ai-draft-claude-sonnet-5-5
  - term: facade-pattern
    boundary:
      zh: 外观模式为复杂子系统提供统一的简化入口，而不是给一组对象添加共用操作
      en: Facade pattern offers a simplified unified entry to a complex subsystem, rather than adding a shared operation for a group of objects
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Helper
    lang: en
    src: java-design-patterns
  - text: 通用辅助类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 给一堆类加功能的帮手
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 外挂操作类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 仆人类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: helper class for a group of objects
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: external utility class for many classes
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Servant
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Servant pattern: put the shared operation in a separate servant class that takes the target objects as parameters, so the served classes stay unchanged and don''t implement that operation themselves.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用仆人模式（Servant pattern）：把共用操作放进独立的 servant 类，并以参数接收目标对象，被服务的类保持不变，自身不实现该操作。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - adapter-pattern
    - facade-pattern
    - strategy-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:servant
---

The Servant pattern is used to perform specific operations for a group of objects without changing the classes of the elements on which it operates.

### In plain words

The Servant pattern effectively centralizes common functionality for multiple classes, enabling decoupled and reusable operations in software development without altering the original classes, promoting efficient design practices.

### When to use

- Use the Servant pattern when you need to provide a common functionality to a group of classes without polluting their class definitions.
- Suitable when the operations performed on the objects are not the primary responsibility of the objects themselves.

### Trade-offs

- Promotes code reuse and separation of concerns by decoupling the operations from the objects they operate on.
- Reduces code duplication by centralizing the shared functionality.
- Can lead to an increase in the number of classes, potentially making the system harder to understand.
- May introduce tight coupling between the Servant and the classes it serves if not designed carefully.

Keywords: Decoupling, Interface, Messaging, Object composition, Resource management
