---
id: mj-p822sgrk
slug: model-view-intent-mvi-pattern
name:
  zh: MVI（模型-视图-意图）
  en: Model-View-Intent (MVI)
type: code-pattern
domains:
  - engineering/patterns/architectural
definition:
  zh: 用户意图改变状态、状态再刷新界面的单向循环架构
  en: 'A user interface architecture with a one-way cycle: user intentions produce a new state, which is then rendered by the screen.'
checklist:
  - id: p1
    zh: 用户操作被表达为意图（Intent）
    en: User actions are expressed as Intents
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 意图修改代表应用状态的模型
    en: Intents modify the Model, which represents the application state
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 视图渲染更新后的状态
    en: The View renders the updated state
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 数据沿意图→模型→视图单向循环流动
    en: 'Data flows in one direction in a cycle: Intent → Model → View'
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: model-view-viewmodel-pattern
    boundary:
      zh: MVVM 通常靠双向数据绑定，状态可分散在多个属性中，不强调单向循环
      en: MVVM typically relies on data binding with state spread across properties, not a strict unidirectional cycle.
    src: ai-draft-claude-sonnet-5-5
  - term: model-view-presenter-mvp-pattern
    boundary:
      zh: MVP 由 Presenter 直接调用视图更新，没有单向状态循环
      en: MVP has a Presenter directly updating the View, with no enforced unidirectional state cycle.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Model-View-Intent (MVI) pattern
    lang: en
    src: java-design-patterns
  - text: MVI
    lang: en
    src: java-design-patterns
  - text: 单向数据流架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 意图驱动状态的模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 状态循环刷新界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 安卓单向状态架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: unidirectional UI architecture
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: intent state view loop
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Model-View-Intent (MVI) pattern: user actions become Intents that update a single Model (state), and the View renders that state, forming a unidirectional cyclical data flow.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用模型-视图-意图（MVI）模式：用户操作转为意图（Intent）更新唯一的模型（状态），视图只渲染该状态，形成单向循环的数据流。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - model-view-viewmodel-pattern
    - model-view-controller-mvc-pattern
    - observer-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:model-view-intent
---

The Model-View-Intent (MVI) pattern creates a unidirectional and cyclical data flow between the Model, View, and Intent components, enhancing UI predictability and state management.

### In plain words

The Model-View-Intent (MVI) pattern is a reactive architectural approach where user actions (Intent) modify the application state (Model), and the updated state is then reflected back in the user interface (View) in a unidirectional and cyclical data flow.

### When to use

- The MVI pattern is useful in applications with complex user interfaces that require a clear separation of concerns, predictable state management, and enhanced maintainability.
- Often applied in reactive programming environments to ensure a smooth data flow and state consistency.

### Trade-offs

- Enhances the predictability of the UI by establishing a clear and cyclical data flow.
- Improves testability due to well-defined separation between components.
- Supports better state management by centralizing the state within the Model.
- Increases complexity for simple UIs due to the structured and cyclical flow.
- Requires familiarity with reactive programming paradigms.
- Can lead to boilerplate code if not managed properly.
