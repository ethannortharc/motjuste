---
id: mj-a8903n1v
slug: flux-pattern
name:
  zh: Flux 架构
  en: Flux architecture
type: code-pattern
domains:
  - engineering/patterns/architectural
definition:
  zh: 数据只沿一个方向流动的前端状态管理架构
  en: The Flux design pattern is intended to manage the flow of data in applications, particularly client-side web applications, by enforcing a unidirectional data flow.
checklist:
  - id: p1
    zh: 数据只沿单一方向流动
    en: Data flows in one direction only
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 视图通过触发 action 而不是直接改状态
    en: Views trigger actions rather than changing state directly
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: dispatcher 把 action 分发给 store
    en: A dispatcher passes actions to stores
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: store 集中保存应用状态
    en: Stores hold centralized application state
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: store 变化后视图重新渲染
    en: Views re-render when stores change
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: observer-pattern
    boundary:
      zh: 观察者模式是对象间一对多通知，不规定单向流动的 action、dispatcher、store 结构
      en: Observer pattern is one-to-many notification between objects and does not prescribe the action-dispatcher-store cycle.
    src: ai-draft-claude-sonnet-5-5
  - term: event-sourcing-pattern
    boundary:
      zh: 事件溯源把状态变化存成事件序列，关注持久化而非前端数据流
      en: Event Sourcing stores state changes as an event sequence; it concerns persistence, not UI data flow.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Flux pattern
    lang: en
    src: java-design-patterns
  - text: 单向数据流
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: action 派发到 store
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 前端状态管理模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 类似 Redux 的架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: unidirectional data flow
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: action dispatcher store view
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: one-way state management
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Flux
    lang: en
    src: java-design-patterns
  - text: Flux
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Structure state management with Flux: views dispatch actions through a dispatcher to centralized stores, and views re-render from store changes, with data flowing in one direction only.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用 Flux 模式（Flux）管理状态：视图触发 action，经 dispatcher 分发给集中的 store，store 变化后视图重新渲染，数据只单向流动。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - observer-pattern
    - singleton-pattern
    - mediator-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: java-design-patterns:flux
---

The Flux design pattern is intended to manage the flow of data in applications, particularly client-side web applications, by enforcing a unidirectional data flow. It aims to simplify the management of complex data interactions and promote a more predictable state behavior across components.

### In plain words

The Flux design pattern manages data flow in applications through a unidirectional architecture, coordinating actions, dispatchers, stores, and views to ensure stable and predictable state management. This pattern is particularly useful for developing responsive client-side web applications.

### Trade-offs

- Ensures a unidirectional data flow that simplifies debugging and testing.
- Enhances consistency across the application by centralizing the application state.
- Improves the predictability of data flow and interaction in large applications.
- Can introduce boilerplate and complexity in smaller applications.
- May require a learning curve to understand the pattern's architecture and its implementation nuances.

Keywords: Client-server, Decoupling, Event-driven, Publish/subscribe, Reactive
