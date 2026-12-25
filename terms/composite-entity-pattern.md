---
id: mj-tdehs8hy
slug: composite-entity-pattern
name:
  zh: 复合实体（Composite Entity）
  en: Composite Entity
type: code-pattern
domains:
  - engineering/patterns/structural
definition:
  zh: 把一组相关的持久化对象当作一个实体来管理
  en: Manages a set of interrelated persistent objects as though they were a single entity, hiding their relationships from clients.
checklist:
  - id: p1
    zh: 一组相互关联的持久化对象由一个统一对象表示
    en: A set of interrelated persistent objects is represented by one unified object
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 客户端通过单一接口交互，而不是直接操作各个对象
    en: Clients interact with a single interface instead of the individual objects
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 用于表示业务模型中的图状数据结构
    en: The pattern represents graph-based data structures in business models
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 常见于企业级（如 EJB）应用
    en: Typically used in enterprise (e.g. EJB) applications
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: composite-pattern
    boundary:
      zh: 组合模式把对象组成树形部分-整体层次，让单个与组合被一致对待，不涉及持久化实体
      en: Composite pattern builds tree-shaped part-whole hierarchies treated uniformly, and is not about persistent entities.
    src: ai-draft-claude-sonnet-5-5
  - term: facade-pattern
    boundary:
      zh: 外观模式为子系统提供统一接口，不要求这些对象是相互关联的持久化实体
      en: Facade pattern offers a unified interface to a subsystem without requiring the parts to be interrelated persistent entities.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Composite Entity pattern
    lang: en
    src: java-design-patterns
  - text: Coarse-Grained Entity
    lang: en
    src: java-design-patterns
  - text: 粗粒度实体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 把相关对象当一个整体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 组合持久化对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 企业级对象聚合
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: group related persistent objects as one
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a Composite Entity: expose a set of interrelated persistent objects through one coarse-grained entity so clients work with a single unified interface instead of each object.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用复合实体（Composite Entity）：把一组相互关联的持久化对象封装成一个粗粒度实体，客户端只通过统一接口操作，而不是逐个操作这些对象。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - decorator-pattern
    - facade-pattern
    - flyweight-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:composite-entity
---

The Composite Entity design pattern is aimed at managing a set of interrelated persistent objects as if they were a single entity. It is commonly used in enterprise applications, particularly within the context of Enterprise JavaBeans (EJB) and similar enterprise frameworks, to represent graph-based data structures within business models. This pattern enables clients to treat these complex structures as a single unit, simplifying operations and interactions.

### In plain words

The Composite Entity pattern allows a set of related persistent objects to be represented and managed by a unified object, simplifying enterprise application design.

### When to use

- Useful in Java enterprise applications where business objects are complex and involve various interdependent persistent objects.
- Ideal for scenarios where clients need to work with a unified interface to a set of objects rather than individual entities.
- Applicable in systems that require a simplified view of a complex data model for external clients or services.

### Trade-offs

- Simplifies client interactions with complex entity models by providing a unified interface.
- Enhances reusability and maintainability of the business layer by decoupling client code from the complex internals of business entities.
- Facilitates easier transaction management and consistency enforcement across a set of related persistent objects.
- May introduce a level of indirection that could impact performance.
- Can lead to overly coarse-grained interfaces that might not be as flexible for all client needs.
- Requires careful design to avoid bloated composite entities that are difficult to manage.

Keywords: Client-server, Data access, Decoupling, Enterprise patterns, Object composition, Persistence, Resource management
