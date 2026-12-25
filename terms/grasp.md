---
id: mj-d7ggp14f
slug: grasp
name:
  zh: GRASP（职责分配模式）
  en: GRASP (General Responsibility Assignment Software Patterns)
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 面向对象中分配类职责的九条设计准则
  en: A set of object-oriented design guidelines for deciding which class should take on which responsibility.
checklist:
  - id: p1
    zh: 信息专家：把职责交给拥有所需信息的类
    en: 'Information Expert: Assign responsibility to the class that has the information needed to fulfill it'
  - id: p2
    zh: 创建者：由聚合、包含或密切使用该对象的类来创建它
    en: 'Creator: Assign responsibility for creating an object to the class that aggregates, contains, or closely uses it'
  - id: p3
    zh: 控制器：由代表整个系统或用例的非界面类处理系统事件
    en: 'Controller: Assign responsibility for handling system events to a non-UI class representing the overall system or a use case'
  - id: p4
    zh: 低耦合：分配职责时尽量减少类之间的依赖，提升复用并缩小变更影响
    en: 'Low Coupling: Assign responsibilities to minimize dependencies between classes, increasing reuse and reducing change impact'
  - id: p5
    zh: 高内聚：让类保持专注、易懂、易管理
    en: 'High Cohesion: Assign responsibilities so that classes remain focused, understandable, and manageable'
  - id: p6
    zh: 多态：用多态操作处理类型相关的行为差异，而不是条件判断
    en: 'Polymorphism: Use polymorphic operations to handle variations in type-based behavior instead of conditionals'
  - id: p7
    zh: 纯虚构：把职责交给不代表领域概念的人造类，以达到低耦合高内聚
    en: 'Pure Fabrication: Assign a set of responsibilities to an artificial class not representing a domain concept, to achieve low coupling and high cohesion'
  - id: p8
    zh: 间接：用中间对象协调其他组件，减少直接耦合
    en: 'Indirection: Assign responsibility to an intermediate object to mediate between other components, reducing direct coupling'
confusables:
  - term: solid-principles
    boundary:
      zh: SOLID 是五条关于类与接口设计的原则，不是专门用来分配职责的一组准则
      en: SOLID is five principles on class and interface design, not a set aimed at assigning responsibilities.
    src: ai-draft-claude-sonnet-5-5
  - term: gof-design-patterns
    boundary:
      zh: GoF 是 23 个具体的结构化设计模式，GRASP (General Responsibility Assignment Software Patterns) 是更基础的职责分配准则
      en: GoF is a catalog of concrete design patterns; GRASP (General Responsibility Assignment Software Patterns) gives more fundamental responsibility-assignment guidelines.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: General Responsibility Assignment Software Patterns (or Principles)
    lang: en
    src: semantic-anchors
  - text: GRASP Patterns
    lang: en
    src: semantic-anchors
  - text: Responsibility-Driven Design Guidelines
    lang: en
    src: semantic-anchors
  - text: 职责分配原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: GRASP原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 谁该负责什么的设计原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 面向对象职责分配
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: responsibility assignment principles
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: GRASP
    lang: en
    src: semantic-anchors
snippets:
  - text: 'Assign responsibilities following GRASP: Information Expert, Creator, Controller, Low Coupling, High Cohesion, Polymorphism, Pure Fabrication and Indirection.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 按 GRASP 分配类的职责：信息专家、创建者、控制器、低耦合、高内聚、多态、纯虚构和间接（Indirection）。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - solid-principles
    - gof-design-patterns
    - clean-architecture
    - domain-driven-design
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:grasp
---

### Core concepts

- **Information Expert:** Assign responsibility to the class that has the information needed to fulfill it
- **Creator:** Assign responsibility for creating an object to the class that aggregates, contains, or closely uses it
- **Controller:** Assign responsibility for handling system events to a non-UI class representing the overall system or a use case
- **Low Coupling:** Assign responsibilities to minimize dependencies between classes, increasing reuse and reducing change impact
- **High Cohesion:** Assign responsibilities so that classes remain focused, understandable, and manageable
- **Polymorphism:** Use polymorphic operations to handle variations in type-based behavior instead of conditionals
- **Pure Fabrication:** Assign a set of responsibilities to an artificial class not representing a domain concept, to achieve low coupling and high cohesion
- **Indirection:** Assign responsibility to an intermediate object to mediate between other components, reducing direct coupling
- **Protected Variations:** Identify points of predicted variation and assign responsibilities to create a stable interface around them

### When to use

- Designing object-oriented systems and deciding where to assign responsibilities
- Improving cohesion and reducing coupling in existing codebases
- Guiding refactoring decisions by evaluating current responsibility assignments
- Teaching foundational object-oriented design principles

### Key proponents

Craig Larman ("Applying UML and Patterns", 3rd ed., 2004)

Keywords: grasp, oop, responsibility-assignment, object-oriented-design, patterns
