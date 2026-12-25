---
id: mj-y2hzpdkg
slug: devsecops
name:
  zh: DevSecOps（开发安全运维一体化）
  en: DevSecOps
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 把安全责任并入开发和运维流程的协作方式
  en: A working culture that makes security a shared responsibility of everyone who builds and runs software, from the start.
checklist:
  - id: p1
    zh: 合并开发、运维和安全职责
    en: Merges development, operations and security responsibilities
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 在 DevOps 基础上加入安全优先级
    en: Extends DevOps with security priorities
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 对开发和运维工作流的干扰尽量小
    en: Minimal disruption to developer and operational workflow
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 打破团队之间的壁垒
    en: Breaks down team silos between stakeholders
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 安全的自动化工作流
    en: Secure, automated workflows
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: devops
    boundary:
      zh: DevOps 只涵盖开发与运维，不明确把安全职责纳入其中
      en: DevOps covers development and operations without explicitly merging in security.
    src: ai-draft-claude-sonnet-5-5
  - term: cloud-native-security
    boundary:
      zh: 云原生安全是为云原生应用构建安全的方法，而 DevSecOps 是跨团队的协作文化
      en: Cloud native security is an approach to securing cloud native apps; DevSecOps is a cross-team culture.
    src: ai-draft-claude-sonnet-5-5
  - term: shift-left
    boundary:
      zh: 左移指把某项工作（如测试、安全）提前到生命周期早期，只是一种做法，不是合并三方职责的文化
      en: Shift Left moves a activity such as testing or security earlier in the lifecycle; it is one practice, not a cultural merger of three responsibilities.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 开发运维加安全
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 安全融入DevOps
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 安全左移的运维
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 研发安全运维
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: DevOps with security
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: security built into DevOps pipeline
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: 研发安全运维一体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 发布流程里做安全
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply DevSecOps: extend DevOps so development, operations and security share responsibility, with security built into automated workflows without disrupting developers.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用 DevSecOps：扩展 DevOps，使开发、运维和安全共同负责，把安全融入自动化工作流，同时不打断开发者。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:devsecops
---

The term DevSecOps refers to a cultural merger of the development, operational, and security responsibilities. It extends the DevOps approach to include security priorities with minimal to no disruption in the developer and operational workflow. Like DevOps, DevSecOps is a cultural shift, pushed by the technologies adopted, with unique adoption methods.

### Problem it addresses

DevOps practices include continuous integration, continuous delivery, and continuous deployment and accelerate application development and release cycles. Unfortunately, automated release processes that fail to represent all organizational stakeholders adequately can exacerbate existing issues. A process that rapidly releases new software without considering security needs can degrade an organization's security posture.

### How it helps

DevSecOps focuses on breaking down team silos and promotes the creation of secure, automated workflows. When selecting security applications, organizations must take advantage of automated CI/CD workflows and policy enforcement that empower the developer. The goal is not to be a blocker but to enforce security policies while giving users accurate information on how to move their project forward. When properly implemented, an organization will gain better team communication and reduce security mishaps and associated costs.
