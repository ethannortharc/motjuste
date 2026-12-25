---
id: mj-81hcpddx
slug: immutable-pattern
name:
  zh: 不可变对象模式
  en: Immutable Object pattern
type: code-pattern
domains:
  - engineering/patterns/idiom
definition:
  zh: 创建后状态不能再改变的对象，要改就新建一个
  en: Ensure that an object's state cannot be changed after it is constructed, making it inherently thread-safe and easier to reason about.
checklist:
  - id: p1
    zh: 状态在构造时就固定
    en: State is fixed at construction time
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 没有 setter 或修改状态的方法
    en: No setters or methods that mutate state
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 修改时返回新对象，而非改动原对象
    en: Changes produce a new object instead of modifying the existing one
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 可在线程间共享，无需同步
    en: Can be shared across threads without synchronization
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: value-object-pattern
    boundary:
      zh: 值对象按值比较相等并表示领域中的描述性概念，通常不可变但重点在语义
      en: Value Object is compared by value and models a descriptive domain concept; it is usually immutable but the focus is semantics.
    src: ai-draft-claude-sonnet-5-5
  - term: immutable-infrastructure
    boundary:
      zh: 不可变基础设施指部署的服务器或容器不被修改，而非代码对象
      en: Immutable Infrastructure concerns deployed servers or containers not being modified, not in-code objects.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Immutable pattern
    lang: en
    src: java-design-patterns
  - text: 不可变类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 创建后不能改的对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 只读对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: final 对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: immutable object
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: read-only object
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: object that cannot be modified
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Immutable
    lang: en
    src: java-design-patterns
  - text: 不可变对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Make this class immutable: set all state in the constructor, expose no setters or mutating methods, and return a new instance for any change so it is safe to share across threads.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 把这个类设计成不可变对象（Immutable）：所有状态在构造时设定，不提供 setter 或修改状态的方法，任何变更都返回新实例，以便在线程间安全共享。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - value-object-pattern
    - builder-pattern
    - prototype-pattern
    - flyweight-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: java-design-patterns:immutable
---

Ensure that an object's state cannot be changed after it is constructed, making it inherently thread-safe and easier to reason about.

### In plain words

An immutable object is one whose state is fixed at construction time and can never change. Instead of modifying an existing object, you create a new one with the desired state.

### When to use

- When objects are shared across threads and synchronization overhead is undesirable.
- When you need objects to be used safely as map keys or in sets (consistent hashCode).
- When you want to model value types such as money, dates, or coordinates.
- When defensive programming is critical and you must prevent accidental state corruption.

### Trade-offs

- Thread safety: No synchronization needed; immutable objects can be shared freely across threads.
- Simplicity: Absence of state changes eliminates a whole category of bugs.
- Safe sharing: Can be freely passed to untrusted code without defensive copying at call sites.
- Cache-friendly: Immutable objects can be cached, interned, or pre-computed without risk.
- Object creation overhead: Every logical "update" allocates a new object, which may pressure the garbage collector in hot paths.
- Verbose construction: Complex objects often require a Builder to avoid unwieldy constructors.
- Not always applicable: Objects that model inherently stateful entities (e.g., a network connection) cannot reasonably be immutable.

Keywords: Immutability, Thread safety, Concurrency, Object composition
