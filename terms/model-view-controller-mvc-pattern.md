---
id: mj-s2x8hcn4
slug: model-view-controller-mvc-pattern
name:
  zh: MVC（模型-视图-控制器）
  en: Model-View-Controller (MVC)
type: code-pattern
domains:
  - engineering/patterns/architectural
definition:
  zh: 把应用拆成模型、视图、控制器三部分的架构模式
  en: Separates an application into model, view and controller, so that each part can be developed on its own.
checklist:
  - id: p1
    zh: 应用被拆成模型、视图、控制器三个部分
    en: 'The application is split into three components: Model, View, Controller'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 模型负责数据和业务逻辑
    en: The Model holds data and business logic
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 视图只负责展示界面
    en: The View only renders the user interface
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 控制器处理用户输入，并在模型与视图之间协调
    en: The Controller handles user input and mediates between Model and View
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 各部分可以独立开发和修改
    en: Each component can be developed and changed independently
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: model-view-viewmodel-pattern
    boundary:
      zh: MVVM 用 ViewModel 通过数据绑定把模型同步到视图，而不是由控制器转发
      en: MVVM uses a ViewModel with data binding to sync Model to View, rather than a Controller mediating.
    src: ai-draft-claude-sonnet-5-5
  - term: front-controller-pattern
    boundary:
      zh: 前端控制器是所有请求的统一入口，只处理请求分发，不是整体三层划分
      en: Front Controller is a single entry point that dispatches requests, not a three-part application split.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Model-View-Controller (MVC) pattern
    lang: en
    src: java-design-patterns
  - text: MVC
    lang: en
    src: java-design-patterns
  - text: 三层分离架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 模型视图控制器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 界面和逻辑分开的模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 控制器夹在中间的架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: model view controller
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: separate UI from business logic
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Structure the app using the Model-View-Controller (MVC) pattern: the Model holds data and business logic, the View only renders UI, and the Controller handles user input and mediates between them.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用模型-视图-控制器（MVC）模式组织应用：模型负责数据和业务逻辑，视图只负责渲染界面，控制器处理用户输入并在两者之间协调。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - observer-pattern
    - strategy-pattern
    - composite-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:model-view-controller
---

Model-View-Controller (MVC) separates an application into a model, a view and a controller, so that each can be developed and changed on its own. It is widely used in web development.

### In plain words

MVC separates the business logic from the user interface, with the Controller mediating between Model and View.

### When to use

- Used in web applications to separate data model, user interface, and user input processing.
- Suitable for applications requiring a clear separation of concerns, ensuring that the business logic, user interface, and user input are loosely coupled and independently managed, following the MVC pattern.

### Trade-offs

- Promotes organized code structure by separating concerns.
- Facilitates parallel development of components.
- Enhances testability due to decoupled nature.
- Easier to manage and update individual parts without affecting others.
- Increased complexity in initially setting up the architecture.
- Can lead to excessive boilerplate if not implemented correctly or for very small projects.

Keywords: Architecture, Client-server, Decoupling, Layered architecture, Presentation
