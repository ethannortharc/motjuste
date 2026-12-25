---
id: mj-pgverpyx
slug: service-layer-pattern
name:
  zh: 服务层（Service Layer）
  en: Service Layer
type: code-pattern
domains:
  - engineering/patterns/architectural
definition:
  zh: 把业务逻辑集中在独立一层，给界面层提供接口
  en: Puts an application's business operations in a distinct layer that presents a clear interface to the user-interface code.
checklist:
  - id: p1
    zh: 业务逻辑集中在独立的一层
    en: Business logic lives in a distinct layer
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 该层对外提供明确的接口
    en: The layer exposes a well-defined API
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 界面层调用服务层，自身不含业务规则
    en: The presentation layer calls the service layer rather than holding business rules
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 业务逻辑可脱离界面单独测试
    en: Business logic can be tested without the UI
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: facade-pattern
    boundary:
      zh: 外观模式只简化子系统接口，不一定承载业务逻辑
      en: Facade pattern only simplifies a subsystem's interface and does not necessarily hold business logic
    src: ai-draft-claude-sonnet-5-5
  - term: model-view-controller-mvc-pattern
    boundary:
      zh: MVC 把应用分为模型、视图、控制器三部分，而非单独抽出业务层
      en: MVC splits an application into model, view, and controller rather than extracting one business layer
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Service Layer pattern
    lang: en
    src: java-design-patterns
  - text: Application Facade
    lang: en
    src: java-design-patterns
  - text: 业务逻辑层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Service 层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 业务层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 应用门面层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: business logic layer
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Service Layer pattern: put business logic in a distinct layer with a well-defined API, and have the presentation layer call it instead of containing business rules.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用服务层（Service Layer）：把业务逻辑放进独立一层并提供明确接口，界面层只调用它，不包含业务规则。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - facade-pattern
    - model-view-controller-mvc-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:service-layer
---

The Service Layer pattern is crucial for developers focusing on building robust application architectures that separate business processes from user interface concerns.

The pattern encapsulates business logic in a distinct layer to promote separation of concerns and to provide a well-defined API for the presentation layer.

### In plain words

Every screen, job and outside program asks the same layer to do things such as placing an order, and none of them holds the rules itself.

### When to use

- Use when you need to separate business logic from presentation logic.
- Ideal for applications with complex business rules and workflows.
- Suitable for projects requiring a clear API for the presentation layer.

### Trade-offs

- Promotes code reuse by encapsulating business logic in one place.
- Enhances testability by isolating business logic.
- Improves maintainability and flexibility of enterprise applications.
- May introduce additional complexity by adding another layer to the application.
- Can result in performance overhead due to the extra layer of abstraction.

Keywords: API design, Business, Decoupling, Enterprise patterns, Layered architecture
