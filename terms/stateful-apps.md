---
id: mj-x4vjp64t
slug: stateful-apps
name:
  zh: 有状态应用
  en: Stateful Apps
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 需要保存数据才能正常工作的应用
  en: Applications that store data they need in order to work, their state, and rely on it from one request to the next.
checklist:
  - id: p1
    zh: 应用保存自身运行所需的数据，如购物车
    en: The app stores data it needs to function, such as a shopping cart
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 后续请求依赖之前交互产生的数据
    en: Later requests depend on data from earlier interactions
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 应用扩缩容、重启或迁移后仍能访问其状态
    en: State must stay reachable when the app is scaled, restarted or moved
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 状态存放在可从任何位置访问的存储中，如数据库
    en: State is kept in storage accessible from anywhere, such as a database
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: stateless-apps
    boundary:
      zh: 无状态应用把每个请求独立处理，不记住之前的交互
      en: Stateless apps handle each request independently and remember nothing from earlier interactions.
    src: ai-draft-claude-sonnet-5-5
  - term: state-pattern
    boundary:
      zh: 状态模式是对象内部切换行为的代码设计模式，与应用是否保存数据无关
      en: The State pattern is a code-level design pattern for switching object behavior, unrelated to whether an app persists data.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 会记住用户数据的应用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 要存数据的应用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 带状态服务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 记得购物车的应用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: app that remembers user data
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: service that stores state
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Treat this service as a stateful app: it stores data needed across requests, such as a cart. Keep that state in storage reachable from anywhere, like a database, so scaling, restarts and moves do not lose it.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请把该服务按有状态应用（stateful app）设计：它要保存跨请求所需的数据，如购物车。状态放在可从任何位置访问的存储（如数据库）中，使扩缩容、重启和迁移不丢数据。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:stateful-apps
---

When we speak of stateful (and stateless) apps, state refers to any data the app needs to store to function as designed. Any kind of online shop that remembers your cart is a stateful app for example.

Today, most applications we use are at least partly stateful. In cloud native environments though, stateful apps are a challenge. This is because cloud native apps are very dynamic. They can be scaled up and down, restarted, and moved around but still need to be able to access their state.

Therefore, stateful apps needs some kind of storage that is accessible from anywhere, like databases.
