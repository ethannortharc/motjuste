---
id: mj-5ncpfqjv
slug: bloc-pattern
name:
  zh: Bloc 模式
  en: BLoC pattern
type: code-pattern
domains:
  - engineering/patterns/architectural
definition:
  zh: 集中管理状态并通知监听者的业务逻辑组件
  en: A component that keeps application state handling apart from the interface, taking in events and emitting a stream of states.
checklist:
  - id: p1
    zh: 持有一个代表当前业务状态的状态对象
    en: Holds a single state object that represents the current business state
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 业务逻辑放在Bloc中，与界面代码分离
    en: Business logic lives in the Bloc, separate from UI code
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 监听者向Bloc注册以接收通知
    en: Listeners register with the Bloc to be notified
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 状态变化时自动通知所有已注册的监听者
    en: State changes automatically notify all registered listeners
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 界面只读取状态，不直接操作数据
    en: UI reads state and does not manipulate data directly
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: observer-pattern
    boundary:
      zh: 观察者模式只定义一对多的通知关系，不要求集中管理状态与业务逻辑
      en: Observer pattern only defines one-to-many notification; it does not centralize state and business logic.
    src: ai-draft-claude-sonnet-5-5
  - term: model-view-controller-mvc-pattern
    boundary:
      zh: MVC 把应用分成模型、视图、控制器三部分，而不是围绕单个状态对象通知监听者
      en: MVC splits an app into model, view and controller rather than centering on one state object notifying listeners.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Business Logic Component
    lang: en
    src: java-design-patterns
  - text: Business Logic Controller
    lang: en
    src: java-design-patterns
  - text: 状态管理组件
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 业务逻辑组件
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 状态变了自动通知界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Bloc状态管理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: state holder that notifies listeners
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Bloc
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Bloc pattern: keep business logic and a single state object in a Bloc, separate from the UI. UI components register as listeners and are notified whenever the state changes, without touching data directly.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 Bloc 模式（Bloc pattern）：把业务逻辑和单一状态对象放在Bloc中，与界面分离。界面组件注册为监听者，状态变化时收到通知，不直接操作数据。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - observer-pattern
    - mediator-pattern
    - model-view-controller-mvc-pattern
tasks:
  - id: code-pattern/flutter-cart
    prompt: 'Write the Dart code for the shopping-cart screen of a Flutter app: the user adds and removes items, sees the total and can check out, which calls a payment API. Under 150 lines. State management: {{term}}. Reply with the code only.'
    output: code
    zh: 写一个 Flutter 应用购物车页面的 Dart 代码：用户增删商品、看总价、结账（调用支付 API），150 行以内，状态管理：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:bloc
---

The Bloc pattern manages the state of an object and allows for dynamically notifying interested listeners about state changes. It separates state management logic from the rest of the application, improving code organization and flexibility.

### In plain words

The Bloc pattern manages a single state object and dynamically notifies registered listeners whenever the state changes.

### When to use

- When you want a clean separation of business logic and UI
- When you need a reactive approach to updating UI based on state changes
- When you want to avoid coupling controllers or presenters directly to data manipulation
- When multiple UI elements need access to the same business logic

### Trade-offs

- Simplifies UI components by removing direct business logic
- Improves testability by isolating state and behavior
- Encourages code reuse by centralizing data flows
- Enhances maintainability through clear separation of concerns
- May introduce additional boilerplate code for managing streams or observers
- Requires careful design to avoid a monolithic “god” component
- Demands consistent reactive programming practices to be effective

Keywords: Abstraction, Data binding, Decoupling, Event-driven, Presentation, Reactive, Reusability, State tracking
