---
id: mj-bv73pkmd
slug: security-chaos-engineering
name:
  zh: 安全混沌工程
  en: Security Chaos Engineering
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 在运行中的系统里有意制造安全故障，看防护能否顶住、哪里会失守
  en: Deliberately injecting security failures into a running system to learn how well its defences hold up and where they fail.
checklist:
  - id: p1
    zh: 定义系统的稳态
    en: Defines a steady state of the system
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 提出系统如何抵御安全故障的假设
    en: States a hypothesis about how the system withstands a security fault
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 在分布式系统上主动开展安全实验
    en: Runs proactive security experiments on a distributed system
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 持续验证，而非一次性
    en: Verifies continuously, not once
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 记录经验教训并落实缓解措施
    en: Records lessons learned and implements mitigations
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: chaos-engineering
    boundary:
      zh: 混沌工程针对一般故障检验系统韧性，不专注于恶意与安全条件
      en: Chaos Engineering tests resilience against general failures, not specifically malicious or security conditions.
    src: ai-draft-claude-sonnet-5-5
  - term: defense-in-depth
    boundary:
      zh: 纵深防御是分层部署独立安全控制的设计，而非做实验验证
      en: Defense in Depth is a design of layered independent controls, not experiments that verify them.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 安全版混沌工程
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 主动攻击自家系统做演练
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 安全故障注入
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: SCE
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: chaos engineering for security
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: security fault injection
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design a Security Chaos Engineering experiment: define the steady state, state a hypothesis, inject a security fault into the distributed system, verify continuously, then record lessons learned and implement mitigations.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 设计一次安全混沌工程（Security Chaos Engineering）实验：定义稳态、提出假设、向分布式系统注入安全故障、持续验证，并记录经验教训、落实缓解措施。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:security-chaos-engineering
---

Security Chaos Engineering or SCE is a discipline based on Chaos Engineering. SCE performs proactive security experimentation on a distributed system to build confidence in the system's capability to withstand turbulent and malicious conditions. Security chaos engineers use scientific method loops to achieve this, including steady-state, hypothesis, continuous verification, lesson learned, and mitigation implementation.

### Problem it addresses

The main priority for site reliability engineers (SREs) and cyber security engineers is to restore service as fast as possible with the goal of achieving zero downtime and minimizing business impact. SREs and cyber security engineers deal both with pre-failure and post-failure incidents situations. Most security issues are challenging to discover and patch quickly, impacting application or system functionality. Additionally, security incidents are usually tricky to uncover during the development phase.

### How it helps

Security Chaos Engineering is built around observability and cyber resiliency practices. It aims to uncover the "unknown unknowns" and build confidence in the system, increasing cyber resiliency and improving observability.

Engineering teams will progressively improve the understanding for security concerns within complex infrastructure, platforms, and distributed systems. SCE improves the cyber resiliency of the entire product, uncovers hidden security issues, exposes the classical blind spots, and prepares teams for critical edge cases. This approach helps SREs, DevOps and DevSecOps engineers create confidence in the system, increase cyber resiliency and improve observability.
