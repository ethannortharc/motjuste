---
id: mj-abnxw9kq
slug: cloud-native-security
name:
  zh: 云原生安全
  en: Cloud Native Security
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 从一开始就把安全做进云原生应用里，而不是事后再加
  en: Building protection into applications designed for dynamic, containerized platforms from the start, rather than adding it afterwards.
checklist:
  - id: p1
    zh: 安全被内建到云原生应用中
    en: Security is built into cloud native applications
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 安全覆盖从开发到生产的整个生命周期
    en: Security covers the whole lifecycle from development to production
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 适应代码快速变更和短暂存在的基础设施
    en: It adapts to rapid code changes and ephemeral infrastructure
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 与 DevSecOps 实践紧密相关
    en: It is closely tied to DevSecOps practice
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: defense-in-depth
    boundary:
      zh: 纵深防御是多层防护的通用安全策略，不特指云原生环境
      en: Defense in Depth is a general multi-layer security strategy, not specific to cloud native environments.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 云上安全
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 容器安全
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 安全左移
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 云应用安全
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: security for cloud apps
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: build security into cloud pipeline
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply cloud native security: build security into the application across its whole lifecycle from development to production, and account for rapid code changes and ephemeral infrastructure, in line with DevSecOps.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用云原生安全（Cloud Native Security）：把安全内建到应用从开发到生产的整个生命周期，并考虑代码快速变更和短暂的基础设施，遵循 DevSecOps。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:cloud-native-security
---

Cloud native security is an approach that builds security into cloud native applications. It ensures that security is part of the entire application lifecycle from development to production. Cloud native security seeks to ensure the same standards as traditional security models while adapting to the particulars of cloud native environments, namely rapid code changes and highly ephemeral infrastructure. Cloud native security is highly related to the practice called DevSecOps.

### Problem it addresses

Traditional security models were built with a number of assumptions that are no longer valid. Cloud native apps change frequently, use a large number of open source tools and libraries, often run in vendor-controlled infrastructure, and are subject to rapid infrastructure changes. Code reviews, long quality assurance cycles, host-based vulnerability scanning, and last minute security reviews cannot scale with cloud native applications.

### How it helps

Cloud native security introduces a new way of working that protects applications by migrating from traditional security models to one where security is involved in every step of the release cycle. Manual audits and checks are largely replaced with automated scans. Rapid code release pipelines are integrated with tools that scan code for vulnerabilities before they’re compiled. Open source libraries are pulled from trusted sources and monitored for vulnerabilities. Instead of slowing change a cloud native security model embraces it by frequently updated vulnerable components or ensuring infrastructure is regularly replaced.
