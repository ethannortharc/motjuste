---
id: mj-4c6tx7rn
slug: layered-architecture-pattern
name:
  zh: 分层架构
  en: Layered Architecture
type: code-pattern
domains:
  - engineering/patterns/architectural
definition:
  zh: 按抽象层级把程序分成上下相邻的若干层
  en: Organizes a program into stacked layers at different levels of abstraction, where each layer relies only on the one beneath.
checklist:
  - id: p1
    zh: 应用被划分为多个层，每层聚合同一抽象级别的任务
    en: The application is split into distinct layers, each grouping tasks at one level of abstraction
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每层职责清晰，关注点分离
    en: Each layer has a clear responsibility, separating concerns
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 各层之间按层级关系交互
    en: Layers interact with each other in a hierarchical way
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 一层的改动不会扩散到应用其余部分
    en: A change in one layer does not propagate through the rest of the application
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: hexagonal-architecture
    boundary:
      zh: 六边形架构以核心领域为中心，通过端口和适配器连接外部，而非上下堆叠
      en: Hexagonal Architecture centers on a domain core connected via ports and adapters, not stacked layers.
    src: ai-draft-claude-sonnet-5-5
  - term: model-view-controller-mvc-pattern
    boundary:
      zh: MVC 把界面分为模型、视图、控制器三部分，不是层级堆叠
      en: MVC splits the UI concerns into Model, View and Controller rather than stacked abstraction levels.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Layered Architecture pattern
    lang: en
    src: java-design-patterns
  - text: N-Tier Architecture
    lang: en
    src: java-design-patterns
  - text: 三层架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 分层结构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 表现层业务层数据层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: N 层架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: presentation business data layers
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Structure the application using Layered Architecture: separate it into distinct layers (e.g. presentation, business, data), each with one clear responsibility. Layers interact hierarchically so a change in one layer doesn''t ripple through the rest.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用分层架构（Layered Architecture）组织应用：拆成表现层、业务层、数据层等，每层职责单一，层间按层级交互，使某层改动不扩散到其他层。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - model-view-controller-mvc-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:layered-architecture
---

The Layered Architecture design pattern helps organize applications into groups of subtasks at different levels of abstraction, facilitating independent development and maintenance of each layer.

### In plain words

The Layered Architecture pattern organizes software into hierarchical groups of tasks, each encapsulated in distinct layers that interact with each other, facilitating ease of maintenance, scalability, and clear separation of concerns.

### When to use

- You want to clearly divide software responsibilities into different parts of the program.
- You want to prevent a change from propagating throughout the application.
- You want to make your application more maintainable and testable.

### Trade-offs

- Improved manageability with separation of concerns
- Easier to update or modify one layer without affecting others
- Promotes reuse of functionalities.
- Potential performance overhead due to layer interaction
- Complexity in layer management
- Challenges in designing an effective layer distribution.

Keywords: Abstraction, Decoupling, Enterprise patterns, Layered architecture, Scalability
