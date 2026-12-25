---
id: mj-834g534j
slug: object-pool-pattern
name:
  zh: 对象池模式
  en: Object Pool
type: code-pattern
domains:
  - engineering/patterns/creational
definition:
  zh: 预先备好一批对象反复借用归还
  en: Keeps a set of ready-made reusable objects that clients borrow and return, avoiding repeated creation and destruction.
checklist:
  - id: p1
    zh: 池中持有一组可复用的实例
    en: A pool holds a set of reusable instances
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 客户端借出对象，用完归还
    en: Clients borrow objects and return them after use
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 对象被回收复用，而非反复创建销毁
    en: Objects are recycled rather than created and destroyed repeatedly
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 实例数量受控
    en: The number of instances is controlled
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: flyweight-pattern
    boundary:
      zh: 享元模式让多处共享同一不可变状态，对象池是借出后独占使用再归还
      en: Flyweight pattern shares common immutable state among many users; a pool lends objects out for exclusive use, then takes them back.
    src: ai-draft-claude-sonnet-5-5
  - term: singleton-pattern
    boundary:
      zh: 单例模式只有一个实例，对象池管理多个实例
      en: Singleton pattern allows only one instance; a pool manages many.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Object Pool pattern
    lang: en
    src: java-design-patterns
  - text: Resource Pool
    lang: en
    src: java-design-patterns
  - text: 连接池那种模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 对象复用池
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 资源池
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 借还对象的池子
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: reuse objects instead of creating new
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: connection pool style
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Implement an Object Pool: keep a controlled set of reusable instances that clients borrow and return after use. Recycle objects instead of creating and destroying them repeatedly.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 实现对象池（Object Pool）：维护数量受控的可复用实例，客户端借出并在用完后归还，通过回收复用来避免反复创建和销毁对象。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - singleton-pattern
    - flyweight-pattern
    - factory-method-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:object-pool
---

The Object Pool design pattern manages a pool of reusable objects, optimizing memory management and application performance by recycling objects rather than creating and destroying them repeatedly.

### In plain words

Object Pool manages a set of instances instead of creating and destroying them on demand.

### When to use

- You need to frequently create and destroy objects, leading to high resource allocation and deallocation costs.
- The objects are expensive to create and maintain (e.g., database connections, thread pools).
- A fixed number of objects need to be controlled, like in connection pooling.
- Object reuse can significantly improve system performance and resource management.

### Trade-offs

- Improved Performance: Reduces the overhead of object creation and garbage collection.
- Resource Management: Controls the number of instances, reducing resource contention and limiting resource usage.
- Scalability: Allows the application to handle more requests by reusing a fixed number of objects.
- Complexity: Adds complexity to the codebase, requiring careful management of the pool.
- Thread Safety: Requires careful handling of concurrent access to the pool, introducing potential synchronization issues.
- Initialization Cost: Initial creation of the pool can be resource-intensive.

Keywords: Game programming, Instantiation, Memory management, Performance, Resource management, Scalability
