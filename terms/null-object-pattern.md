---
id: mj-fa4tpnm9
slug: null-object-pattern
name:
  zh: 空对象模式
  en: Null Object
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 用一个什么都不做的默认对象代替 null
  en: Supplies a do-nothing stand-in object instead of an empty reference, so callers need no checks for absence.
checklist:
  - id: p1
    zh: 空对象类实现与真实对象相同的接口
    en: A null-object class implements the same interface as real objects
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 其方法提供默认或无操作行为
    en: Its methods provide default or do-nothing behavior
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 用它代替 null 表示缺失的对象
    en: It is returned in place of null for absent objects
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 客户端代码无需做 null 判断
    en: Client code makes no null checks
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: strategy-pattern
    boundary:
      zh: 策略模式是可互换的一组算法，而非专门代替缺失对象
      en: Strategy pattern swaps among a family of algorithms, not specifically standing in for an absent object.
    src: ai-draft-claude-sonnet-5-5
  - term: state-pattern
    boundary:
      zh: 状态模式随内部状态改变行为，空对象行为固定为默认
      en: State pattern changes behavior with internal state; a null object has fixed default behavior.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Null Object pattern
    lang: en
    src: java-design-patterns
  - text: Active Nothing
    lang: en
    src: java-design-patterns
  - text: 空实现对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 代替null的默认对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 啥也不做的对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Null Object 模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: default object instead of null
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: do-nothing object
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Null Object pattern: return an object implementing the same interface with default, do-nothing behavior instead of null. Clients should call it without any null checks.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用空对象模式（Null Object）：用实现相同接口、行为为默认或无操作的对象代替 null 返回，客户端调用时无需任何 null 判断。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - strategy-pattern
    - state-pattern
    - factory-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:null-object
---

The Null Object Pattern is a design pattern that provides a seamless way to handle absent objects without performing null checks, streamlining your applications.

### In plain words

Null Object pattern handles "empty" objects gracefully.

### When to use

- When you need to provide a default behavior in place of a null reference.
- To simplify the client code by eliminating null checks.
- When a default action is preferable to handling a null reference.

### Trade-offs

- Eliminates the need for null checks, reducing the risk of NullPointerException.
- Simplifies the client code and enhances readability.
- Promotes the use of polymorphism by handling default behavior through a common interface.
- May introduce additional classes, potentially increasing the overall complexity of the system.
- The default behavior might mask potential issues that would otherwise be caught by explicit null handling.

Keywords: Code simplification, Decoupling, Polymorphism
