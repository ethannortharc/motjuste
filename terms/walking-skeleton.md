---
id: mj-m42bcx4r
slug: walking-skeleton
name:
  zh: 行走骨架（Walking Skeleton）
  en: Walking Skeleton
type: methodology
domains:
  - engineering/architecture
definition:
  zh: 先做出贯通所有架构层、可上线的最小实现
  en: A minimal, production-capable implementation that runs end to end through every architectural layer, built before significant feature work begins.
checklist:
  - id: p1
    zh: 从第一天起端到端：在大量功能开发之前，用最小实现贯通UI、应用逻辑、领域、持久化和部署流水线等每个架构层
    en: 'End-to-end from day one: a minimal implementation that touches every layer, from the interface to storage and deployment, before any significant feature work'
  - id: p2
    zh: 可用于生产：不同于一次性原型，行走骨架是可以上线的真实代码
    en: 'Production-capable: Unlike a throwaway prototype, the walking skeleton is *real code* that can be shipped to production.'
  - id: p3
    zh: 功能最小、结构完整：一个简单的用户流程（一个按钮、一个表单、一条记录）就够了
    en: 'Minimal functionality, maximum structure: A single trivial user journey (one button, one form, one record) is enough.'
  - id: p4
    zh: 尽早降低风险：集成风险（生产环境数据库驱动、认证对接、部署流水线是否可达）在第一天就暴露
    en: 'Early risk reduction: integration risks, such as the database driver, the identity provider or the deploy pipeline, show on day one'
  - id: p5
    zh: 能走才算数：骨架必须走完完整生命周期（构建、部署、处理请求、返回响应、记录事件），而不只是存在
    en: 'Walking means working: the skeleton goes through its full life cycle: it is built, deployed, serves a request, answers and logs, instead of only existing'
  - id: p6
    zh: 迭代的基础：骨架跑通后，真实功能就是在已验证的结构上做增量开发
    en: 'Foundation for iteration: Once the skeleton walks, adding real features becomes additive work on a known-good structure.'
  - id: p7
    zh: 不是原型：原型会被丢弃，行走骨架则会持续生长
    en: 'Not a prototype: A prototype is discarded; a walking skeleton is grown.'
confusables:
  - term: tracer-bullet
    boundary:
      zh: 曳光弹开发是贯通系统的薄切片，更强调探路验证方向，二者非常接近
      en: Tracer Bullet is a thin end-to-end slice emphasizing probing the right direction; the two are very close in practice
    src: ai-draft-claude-sonnet-5-5
  - term: thin-vertical-slice
    boundary:
      zh: 薄垂直切片是贯穿各层交付的一个小功能，重点在功能而不是先验证整体架构
      en: Thin Vertical Slice delivers one small feature through all layers, focusing on the feature rather than proving the overall architecture
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Skeleton Architecture
    lang: en
    src: semantic-anchors
  - text: End-to-End Thin Implementation
    lang: en
    src: semantic-anchors
  - text: 最小可运行骨架
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 先打通全链路的最小版本
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 端到端最小实现
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 架构骨架先行
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: thin end-to-end implementation
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: minimal architecture that runs end to end
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Start with a Walking Skeleton: a minimal, production-capable implementation of one trivial user journey that runs end to end through UI, logic, persistence and the deploy pipeline, before building real features.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 先做行走骨架（Walking Skeleton）：用一个最简单的用户流程实现可上线的最小版本，贯通UI、逻辑、持久化和部署流水线，然后再开发真实功能。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - tracer-bullet
    - thin-vertical-slice
    - clean-architecture
    - hexagonal-architecture
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:walking-skeleton
---

### Core concepts

- **End-to-end from day one:** A minimal implementation that touches every architectural layer — UI, application logic, domain, persistence, deployment pipeline — before any significant feature work begins.
- **Production-capable:** Unlike a throwaway prototype, the walking skeleton is *real code* that can be shipped to production. It passes through CI/CD, runs on target infrastructure, and forms the foundation for subsequent features.
- **Minimal functionality, maximum structure:** A single trivial user journey (one button, one form, one record) is enough. The value is in proving the *structure*, not the feature set.
- **Early risk reduction:** Integration risks (does the DB driver work in prod? does auth talk to the identity provider? does the deploy pipeline reach the target?) surface on day one instead of week twelve.
- **Walking = working:** "Walking" is the defining verb — the skeleton must move through its full lifecycle (build, deploy, serve a request, return a response, log an event), not just compile.
- **Foundation for iteration:** Once the skeleton walks, adding real features becomes additive work on a known-good structure. No "big bang" integration later.
- **Not a prototype:** A prototype is discarded; a walking skeleton is grown. The distinction matters — prototype code tempts shortcuts that don't belong in production.

### When to use

- Starting a new system where integration between layers carries architectural risk
- Greenfield projects with unfamiliar tech stacks or deployment targets
- Validating CI/CD, infrastructure, and cross-team contracts before scaling development
- Distributed systems where the "it works on my machine" gap is dangerous
- Any project where the first production deploy should happen *early*, not *late*

### Key proponents

Alistair Cockburn ("Agile Software Development", 2001); the term originates in his collaboration with Ralph Hodgson

Keywords: architecture, inception, end-to-end, deployment, risk-reduction
