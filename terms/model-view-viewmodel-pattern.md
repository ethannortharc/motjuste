---
id: mj-z6bzq6fe
slug: model-view-viewmodel-pattern
name:
  zh: MVVM（模型-视图-视图模型）
  en: Model-View-ViewModel
type: code-pattern
domains:
  - engineering/patterns/architectural
definition:
  zh: 用视图模型把数据绑定到界面的三层架构模式
  en: Separates user interface from logic by placing a presentation-oriented object between data and screen that the screen binds to.
checklist:
  - id: p1
    zh: 应用分为模型、视图、视图模型三部分
    en: 'The application has three parts: Model, View, ViewModel'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 模型负责数据和业务逻辑
    en: The Model holds data and business logic
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 视图负责显示界面
    en: The View displays the user interface
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 视图模型作为中介把模型数据绑定到视图
    en: The ViewModel binds Model data to the View as an intermediary
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: model-view-controller-mvc-pattern
    boundary:
      zh: MVC 用控制器处理输入并更新视图，而不是靠视图模型做数据绑定
      en: MVC uses a Controller to handle input and update the View, rather than a ViewModel with binding.
    src: ai-draft-claude-sonnet-5-5
  - term: model-view-presenter-mvp-pattern
    boundary:
      zh: MVP 的展示器主动调用视图方法更新界面，而非依赖绑定
      en: MVP's Presenter actively calls View methods to update the UI instead of relying on binding.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Model-View-ViewModel pattern
    lang: en
    src: java-design-patterns
  - text: MVVM
    lang: en
    src: java-design-patterns
  - text: 数据绑定架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 视图模型模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Vue 那种架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 界面和数据自动同步的模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: model view viewmodel
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: data binding architecture
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Model-View-ViewModel (MVVM) pattern: the Model holds data and business logic, the View displays the UI, and the ViewModel mediates by exposing Model data bound to the View.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用模型-视图-视图模型（MVVM）模式：模型负责数据和业务逻辑，视图负责显示界面，视图模型作为中介暴露数据并与视图绑定。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - model-view-controller-mvc-pattern
    - model-view-presenter-mvp-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:model-view-viewmodel
---

The intent of the Model-View-ViewModel (MVVM) pattern is to provide a clear separation of concerns between the UI logic, the presentation logic, and the business logic by dividing the application into three interconnected components: Model, View, and ViewModel.

### In plain words

The MVVM design pattern separates an application into three distinct components: the Model, which holds the data and business logic; the View, which displays the user interface; and the ViewModel, which acts as an intermediary to bind data from the Model to the View.

### Trade-offs

- Improved testability due to decoupling of business and presentation logic.
- Easier maintenance and modification of the user interface without affecting the underlying data model.
- Enhanced reusability of the ViewModel across different views if designed generically.
- Increased complexity in small applications where simpler patterns might suffice.
- Learning curve associated with understanding and applying the pattern correctly.

Keywords: Architecture, Data binding, Decoupling, Presentation, Scalability
