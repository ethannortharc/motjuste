---
id: mj-d661area
slug: stateless-apps
name:
  zh: 无状态应用
  en: Stateless Apps
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 每个请求都独立处理、自己不保存会话数据的应用
  en: An application that handles every request on its own and keeps no session data from earlier ones.
checklist:
  - id: p1
    zh: 每个请求独立处理
    en: Each request is handled independently
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 不记住之前的交互或用户数据
    en: No previous interactions or user data are remembered
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 应用所在服务器上不保存客户端会话数据
    en: No client session data is stored on the app's own server
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 请求必须自带所需的全部信息
    en: Each request has to bring everything that is needed to answer it
    src: ai-draft-claude-opus-5-6
confusables:
  - term: stateful-apps
    boundary:
      zh: 有状态应用需要保存数据，后续请求会参考之前的交互
      en: Stateful apps store data and take previous interactions into account when handling requests.
    src: ai-draft-claude-sonnet-5-5
  - term: twelve-factor-app
    boundary:
      zh: 十二要素应用是一整套云原生应用方法论，无状态只是其中的一项要求
      en: Twelve-Factor App is a broader cloud-native methodology, of which stateless processes are only one part.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 不记数据的应用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 每次请求都独立的服务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不保存会话的应用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 无会话服务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: app that remembers nothing between requests
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: service without session data
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design this service as a stateless app: handle every request independently, keep no client session data on the server, and remember nothing from earlier interactions.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请把该服务设计为无状态应用（stateless app）：每个请求独立处理，服务器上不保存客户端会话数据，也不记住之前的交互。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-opus-5-6
upstream_key: cncf-glossary:stateless-apps
---

Stateless applications handle each request independently without remembering any previous interactions or user data. Data from previous interactions is referred to as state; since the application does not keep that data itself, it is state*less*. What has to last can still be kept elsewhere, for example in a database. Here's an example: When you use a search engine, and that search is interrupted (e.g., the window is closed), those search results are lost. You'll need to start all over.

On the other hand, applications that process requests while considering previous interactions are called stateful applications.
