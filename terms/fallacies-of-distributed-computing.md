---
id: mj-aqt778bs
slug: fallacies-of-distributed-computing
name:
  zh: 分布式计算的八大谬误
  en: Fallacies of Distributed Computing
type: methodology
domains:
  - engineering/architecture
definition:
  zh: 人们对网络常有的八个想当然却错误的假设
  en: Eight commonly held but false assumptions about networks that cause distributed systems to fail under real-world conditions.
checklist:
  - id: p1
    zh: 八个错误假设：（1）网络是可靠的
    en: 'The eight false assumptions: (1) The network is reliable.'
  - id: p2
    zh: 重要性：每个假设在本地开发时看似合理，在生产环境中却不成立；基于它们构建的系统在真实网络条件下会失败
    en: 'Why it matters: Each assumption is comfortable in local development and false in production; building on them produces systems that fail under real network conditions'
  - id: p3
    zh: 作为审查清单：用它逐条审视分布式设计，针对每个谬误，问现实中相反情况发生时会怎样，用重试、超时、背压等来应对
    en: 'As an audit checklist: for each fallacy, ask what the design does when the opposite is true, with retries, timeouts, backpressure and the like as answers'
  - id: p4
    zh: 缓解提示：可靠性 → 重试/幂等；延迟 → 批处理/就近部署；安全 → 零信任；拓扑 → 服务发现；同质性 → 明确契约和版本管理
    en: 'Mitigation cues: reliability by retries and idempotency, latency by batching and locality, security by zero trust, topology by service discovery, homogeneity by explicit contracts and versions'
confusables:
  - term: cap-theorem
    boundary:
      zh: CAP 定理说明网络分区时必须在一致性与可用性之间取舍，是一条定理而非假设清单
      en: CAP Theorem is a formal trade-off between consistency and availability during partitions, not a list of false assumptions.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: The Eight Fallacies of Distributed Computing
    lang: en
    src: semantic-anchors
  - text: Deutsch's Fallacies
    lang: en
    src: semantic-anchors
  - text: Fallacies of Networked Computing
    lang: en
    src: semantic-anchors
  - text: 分布式八大误区
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 网络八个错误假设
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 分布式系统常见误区
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Deutsch 八谬误
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: eight false assumptions about networks
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: network is reliable fallacy
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Review this design against the Fallacies of Distributed Computing: for each of the eight false assumptions (reliable network, zero latency, infinite bandwidth, etc.), state what happens when the opposite is true and how it is mitigated.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请对照分布式计算的八大谬误（Fallacies of Distributed Computing）审查此设计：针对每条错误假设（网络可靠、零延迟、带宽无限等），说明相反情况发生时会怎样及对应的缓解措施。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - cap-theorem
    - event-driven-architecture
    - hexagonal-architecture
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:fallacies-of-distributed-computing
---

### Core concepts

- **The eight false assumptions:** (1) The network is reliable. (2) Latency is zero. (3) Bandwidth is infinite. (4) The network is secure. (5) Topology doesn't change. (6) There is one administrator. (7) Transport cost is zero. (8) The network is homogeneous
- **Why it matters:** Each assumption is comfortable in local development and false in production; building on them produces systems that fail under real network conditions
- **As an audit checklist:** Invoke the list to interrogate a distributed design — for each fallacy, ask what happens when the real-world opposite is true (retries, timeouts, backpressure, encryption, service discovery, capacity limits, protocol negotiation)
- **Mitigation cues:** Reliability → retries/idempotency; latency → batching/locality; security → zero-trust; topology → service discovery; homogeneity → explicit contracts and versioning

### When to use

- Reviewing or hardening a distributed/microservice design
- Writing resilience requirements (timeouts, retries, circuit breakers)
- Onboarding developers moving from monolith to distributed thinking
- Post-incident analysis of network-related outages

### When not to use

- For purely in-process, single-machine logic with no network calls
- As a substitute for measuring your actual network's behaviour

### Key proponents

L. Peter Deutsch (first seven, Sun Microsystems, c. 1994); James Gosling added the eighth ("the network is homogeneous"); early items credited to Bill Joy and Tom Lyon

Keywords: distributed-systems, networking, reliability, latency, fallacies, resilience
