---
id: mj-70zb4qb8
slug: presentation-model-pattern
name:
  zh: 展示模型（Presentation Model）
  en: Presentation Model pattern
type: code-pattern
domains:
  - engineering/patterns/architectural
definition:
  zh: 用独立模型承载界面状态与行为，视图只负责显示
  en: A separate model that holds a user interface's data and behaviour, so the view merely displays it.
checklist:
  - id: p1
    zh: 界面状态与行为放在独立的模型中
    en: UI state and behavior in a separate model
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 视图只负责渲染该模型
    en: View only renders the model
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 业务逻辑不进入界面层
    en: Business logic kept out of the UI
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 该模型可脱离界面单独测试
    en: Model testable without UI
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 多个视图可复用同一模型
    en: Multiple views can share one model
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: model-view-viewmodel-pattern
    boundary:
      zh: MVVM 通常通过数据绑定自动同步视图与视图模型
      en: MVVM typically uses data binding to sync view and view model automatically.
    src: ai-draft-claude-sonnet-5-5
  - term: model-view-presenter-mvp-pattern
    boundary:
      zh: MVP 由 Presenter 主动操作视图，而展示模型由视图来读取模型状态
      en: In MVP the presenter drives the view; here the view reads state from the presentation model.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Application Model
    lang: en
    src: java-design-patterns
  - text: 界面逻辑独立模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 视图模型模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: UI状态分离
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 应用模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: UI logic separate model
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: view state model
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Presentation Model
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Presentation Model pattern: put UI state and behavior in a separate model that the view simply renders. Keep business logic out of the view so the model can be tested without the UI.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用展示模型（Presentation Model）模式：把界面状态和行为放入独立模型，视图只负责渲染。业务逻辑不放进视图，使模型可脱离界面测试。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - model-view-controller-mvc-pattern
    - model-view-presenter-mvp-pattern
    - observer-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:presentation-model
---

The Presentation Model pattern separates the logic of the user interface (UI) from the business logic by creating a model that represents the data and behavior of the UI independently.

### In plain words

The Presentation Model design pattern separates the UI logic from the business logic by creating an intermediate model that represents the data and behavior of the UI independently, enhancing testability, maintainability, and flexibility.

### When to use

- Use when you want to decouple the UI from the underlying business logic to allow for easier testing, maintenance, and the ability to support multiple views or platforms.
- Ideal for applications where the UI changes frequently or needs to be different across various platforms while keeping the core logic intact.

### Trade-offs

- Decoupling: Enhances separation of concerns, making the system more modular and testable.
- Testability: Facilitates unit testing of UI logic without the need for actual UI components.
- Maintainability: Simplifies maintenance by isolating changes to the UI or business logic.
- Flexibility: Supports multiple views for the same model, making it easier to adapt the UI for different platforms.
- Complexity: Can introduce additional layers and complexity in the application architecture.
- Learning Curve: May require a deeper understanding of binding mechanisms and state management.

Keywords: Decoupling, Encapsulation, Presentation, Testing
