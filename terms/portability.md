---
id: mj-57aeq6k5
slug: portability
name:
  zh: 可移植性
  en: Portability
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 软件换到别的运行环境时，不用大改也能正常工作
  en: How easily software can be moved to a different operating environment, such as another platform or provider, without major changes.
checklist:
  - id: p1
    zh: 软件能在不同运行环境（如其他云厂商或操作系统）中运行
    en: The software runs in different operating environments, such as other cloud providers or operating systems
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 迁移到新环境无需大幅改造
    en: Moving to a new environment needs no major rework
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 适配新环境的工作量在合理范围内
    en: The effort to adapt to a new environment stays within reasonable limits
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 不依赖某一特定云厂商、操作系统或供应商
    en: It does not depend on one specific cloud provider, OS or vendor
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: scalability
    boundary:
      zh: 可伸缩性说的是系统能否随负载增长，而不是能否换到别的环境
      en: Scalability is about how well a system grows with load, not about moving to another environment
    src: ai-draft-claude-sonnet-5-5
  - term: reliability
    boundary:
      zh: 可靠性说的是系统遇到故障时的表现，与能否迁移环境无关
      en: Reliability is about how a system responds to failure, not about running in other environments
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 换环境也能跑
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不被厂商绑定
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 跨平台迁移能力
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 方便搬家的软件
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: avoid vendor lock-in
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: works across environments
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design for portability: the software should run in different operating environments (cloud providers, operating systems, vendors) without major rework, avoiding lock-in to any single one.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 按可移植性（Portability）设计：软件应能在不同运行环境（云厂商、操作系统、供应商）中运行且无需大改，避免被某一环境锁定。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:portability
---

A software characteristic, portability is a form of reusability that helps to avoid "lock-in" to certain operating environments, e.g. cloud providers, operating systems or vendors.

Traditionally, software is often built for specific environments (e.g. AWS or Linux). Portable software, on the other hand, works in different operating environments without needing major rework. An application is considered portable if the effort required to adapt it to a new environment is within reasonable limits. The phrase "to port" means to modify software and make it adaptable to work on a different computer system.
