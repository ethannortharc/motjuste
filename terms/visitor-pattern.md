---
id: mj-x4vk25ty
slug: visitor-pattern
name:
  zh: 访问者模式
  en: Visitor pattern
type: code-pattern
domains:
  - engineering/patterns/behavioral
  - engineering/design-principles
definition:
  zh: 把对一组对象的操作单独放进访问者对象，新增操作时不必改这些对象的类
  en: Puts an operation on the elements of an object structure into an object of its own, so that new operations need no change to the elements.
checklist:
  - id: p1
    zh: 操作放在独立的访问者对象中，而不在元素类里
    en: Operations live in separate visitor objects, not in the element classes
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每个元素提供接受访问者的accept方法
    en: Each element exposes an accept method that takes a visitor
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 访问者为每种元素类型定义visit方法
    en: The visitor defines a visit method for each element type
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 新增操作无需修改元素类
    en: New operations are added without changing the element classes
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 元素类的结构稳定且固定
    en: The element class structure is stable and fixed
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: acyclic-visitor-pattern
    boundary:
      zh: 无环访问者模式去掉访问者与元素层级间的循环依赖，更易扩展新元素类型
      en: Acyclic Visitor pattern removes the cyclic dependency between visitor and element hierarchy, making new element types easier to add
    src: ai-draft-claude-sonnet-5-5
  - term: composite-pattern
    boundary:
      zh: 组合模式描述对象如何组成树结构，而不是在其上定义外部操作
      en: Composite pattern describes how objects form a tree, rather than defining external operations over it
    src: ai-draft-claude-sonnet-5-5
  - term: iterator-pattern
    boundary:
      zh: 迭代器只负责按顺序遍历元素，不负责按元素类型执行不同操作
      en: Iterator only traverses elements in order and does not apply type-specific operations.
    src: ai-draft-claude-sonnet-5-5
  - term: interpreter-pattern
    boundary:
      zh: 解释器为语法树节点自带解释逻辑，而访问者把操作放在节点之外
      en: Interpreter pattern puts evaluation logic inside syntax tree nodes, while Visitor pattern keeps operations outside the nodes.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 遍历节点执行操作的模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不改类就加新操作
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: accept和visit那套
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 给对象结构加操作
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: add operations without changing classes
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: accept and visit methods
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: GoF Visitor Pattern (Behavioral)
    lang: en
    src: semantic-anchors
  - text: 双分派模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 操作与对象结构分离
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 遍历时按类型处理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 给类加操作不改类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: double dispatch pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: add operations without modifying classes
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: 访问者模式（GoF Visitor）
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Visitor
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Apply the Visitor pattern: put each new operation in a visitor class with a visit method per element type, and give elements an accept(visitor) method, so operations can be added without changing element classes.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用访问者模式（Visitor）：把每个新操作放进访问者类，为每种元素类型写一个visit方法，元素只提供accept(visitor)方法，这样新增操作无需修改元素类。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 'Use the GoF Visitor pattern: give each element an accept(visitor) method that calls the matching visit method (double dispatch), and implement each new operation as a separate visitor class.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用访问者模式（GoF Visitor）：每个元素提供 accept(visitor) 方法并回调对应的 visit 方法（双分派），每个新操作实现为独立的访问者类。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - composite-pattern
    - interpreter-pattern
    - strategy-pattern
    - gof-design-patterns
    - iterator-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-opus-5-6
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
  text.more: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:visitor
merged_from:
  - mj-kcwp8dcz
---

The Visitor pattern takes an operation out of the classes it works on and puts it into an object of its own, the visitor. A new operation is then a new visitor, and the classes of the elements stay as they are.

### In plain words

The Visitor pattern defines operations that can be performed on nodes of various data structures, enhancing application extensibility.

### When to use

- Implement the Visitor design pattern when you need to efficiently perform operations across groups of similar objects without modifying their classes, and you want to avoid polluting their classes with this operation.
- Use it when a class structure is stable, but you need to perform new operations on the structure without changing it.
- It's beneficial when the set of classes are fixed and only the operations need to be extended.

### Trade-offs

- Simplifies adding new operations: Adding a new operation is straightforward because you can add a new visitor without changing existing code.
- Single Responsibility Principle: The Visitor pattern allows you to move related behavior into one class.
- Open/Closed Principle: Elements can stay closed to modification while visitors are open to extension.
- Adding new element classes: If you need to add new types of elements, you'll need to change both the visitor interface and all of its concrete visitors.
- Circular dependencies: In complex systems, this pattern can introduce circular dependencies between visitor and element classes.
- Breaking encapsulation: Visitor pattern requires that the element classes expose enough details to allow the visitor to do its job, potentially breaking encapsulation.

Keywords: Decoupling, Extensibility, Gang of Four, Object composition, Polymorphism

---

*From [Semantic Anchors](https://github.com/LLM-Coding/Semantic-Anchors) (Apache-2.0)*

Keywords: GoF, design pattern, behavioral, visitor, double dispatch, operations, traversal

### More key points

- Elements expose an accept(visitor) method
- A visitor interface has a visit method per element type
- Accept calls back the matching visit method (double dispatch)
- New operations are added as new visitor classes without changing elements
- The visitor traverses or is applied across the object structure
