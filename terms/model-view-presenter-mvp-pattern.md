---
id: mj-xdj9q70q
slug: model-view-presenter-mvp-pattern
name:
  zh: MVP（模型-视图-展示器）
  en: Model-View-Presenter (MVP)
type: code-pattern
domains:
  - engineering/patterns/architectural
definition:
  zh: 由展示器居中协调视图与模型的界面架构模式
  en: MVP aims to separate the user interface (UI) logic from the business logic and model in a software application, enabling easier testing and maintenance.
checklist:
  - id: p1
    zh: 应用分为模型、视图、展示器三部分
    en: 'The application has three parts: Model, View, Presenter'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 展示器在视图和模型之间居中协调
    en: The Presenter mediates between View and Model
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 视图不含业务逻辑
    en: The View holds no business logic
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 展示器逻辑可脱离视图单独测试
    en: Presenter logic can be tested separately from the View
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: model-view-controller-mvc-pattern
    boundary:
      zh: MVC 由控制器处理输入，视图常可直接读取模型；MVP 中视图与模型完全隔开
      en: In MVC the Controller handles input and the View may read the Model directly; in MVP the View and Model are fully separated.
    src: ai-draft-claude-sonnet-5-5
  - term: mvp
    boundary:
      zh: MVP 也指最小可行产品，是产品策略概念，与代码架构无关
      en: MVP also abbreviates Minimum Viable Product, a product strategy concept unrelated to code architecture.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Model-View-Presenter (MVP) pattern
    lang: en
    src: java-design-patterns
  - text: MVP
    lang: en
    src: java-design-patterns
  - text: 展示器模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Presenter 模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 界面逻辑放展示器里
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 视图模型之间加个中间层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: model view presenter
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: presenter mediates view and model
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Model-View-Presenter (MVP) pattern: the View is passive and holds no business logic, the Presenter mediates between View and Model, and the Presenter can be tested without the View.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用模型-视图-展示器（MVP）模式：视图保持被动、不含业务逻辑，展示器在视图和模型之间协调，且可脱离视图单独测试。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - model-view-controller-mvc-pattern
    - model-view-viewmodel-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:model-view-presenter
---

MVP aims to separate the user interface (UI) logic from the business logic and model in a software application, enabling easier testing and maintenance.

### In plain words

The Model-View-Presenter (MVP) pattern separates the user interface, business logic, and data interaction in an application, with the presenter mediating between the view and the model to facilitate clear communication and updates.

### Trade-offs

- Enhances testability of UI logic by allowing the presenter to be tested separately from the view.
- Promotes a clean separation of concerns, making the application easier to manage and extend.
- Facilitates easier UI updates without affecting the business logic.
- Increases complexity with more classes and interfaces.
- Requires careful design to avoid over-coupling between the presenter and the view.

Keywords: Architecture, Client-server, Decoupling, Enterprise patterns, Interface, Presentation
