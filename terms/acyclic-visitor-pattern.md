---
id: mj-sdnjj237
slug: acyclic-visitor-pattern
name:
  zh: 无环访问者模式
  en: Acyclic Visitor
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 不改原有类层次就能加新操作，且避免循环依赖的访问者
  en: Lets new operations be added to a class hierarchy without modifying it, while avoiding cyclic dependencies between the hierarchy and those operations.
checklist:
  - id: p1
    zh: 新增操作时不修改已有元素类层次
    en: New operations are added without modifying the existing element hierarchy
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 操作放在层次之外的访问者类中
    en: Operations live outside the hierarchy in visitor classes
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 访问者只需处理自己关心的元素类型
    en: Visitors can handle only the element types they care about
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 新增元素子类不会迫使其他元素重新编译
    en: Adding new element derivatives does not force recompiling all other elements
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: visitor-pattern
    boundary:
      zh: 普通访问者的接口列出所有元素类型，新增元素会牵连所有访问者
      en: The classic Visitor pattern interface lists every element type, so adding an element affects all visitors.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Acyclic Visitor pattern
    lang: en
    src: java-design-patterns
  - text: 非循环访问者
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不循环依赖的访问者
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 给类层次加功能不改类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 访问者模式改进版
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: visitor without cyclic dependency
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: add operations without modifying hierarchy
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Acyclic Visitor pattern: add operations to the existing class hierarchy via visitors without modifying it, with each visitor implementing only the element types it handles and no cyclic dependency.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用无环访问者模式（Acyclic Visitor）：通过访问者给现有类层次添加操作而不修改它，每个访问者只实现自己处理的元素类型，且不产生循环依赖。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - composite-pattern
    - decorator-pattern
    - visitor-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:acyclic-visitor
---

The Acyclic Visitor pattern decouples operations from an object hierarchy, providing a flexible design for various applications.

### In plain words

Acyclic Visitor allows functions to be added to existing class hierarchies without modifying the hierarchies.

### When to use

- When you need to add a new function to an existing hierarchy without the need to alter or affect that hierarchy.
- When there are functions that operate upon a hierarchy, but which do not belong in the hierarchy itself. e.g. the ConfigureForDOS / ConfigureForUnix / ConfigureForX issue.
- When you need to perform very different operations on an object depending upon its type.
- When the visited class hierarchy will be frequently extended with new derivatives of the Element class.
- When the recompilation, relinking, retesting or redistribution of the derivatives of Element is very expensive.

### Trade-offs

- Extensible: New operations can be added easily without changing the object structure.
- Decoupled: Reduces coupling between the objects and the operations on them.
- No dependency cycles: Ensures acyclic dependencies, improving maintainability and reducing complexity.
- Increased complexity: Can introduce additional complexity with the need for multiple visitor interfaces.
- Maintenance overhead: Every new element type needs a visitor interface of its own, and nothing warns when a visitor does not handle it.

Keywords: Decoupling, Extensibility, Interface, Object composition
