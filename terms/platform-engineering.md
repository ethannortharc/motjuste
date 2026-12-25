---
id: mj-e31ah0cb
slug: platform-engineering
name:
  zh: 平台工程
  en: Platform Engineering
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 为开发者搭建自助工具和流程的工程实践
  en: The practice of building internal tools and self-service workflows that make software developers more productive.
checklist:
  - id: p1
    zh: 为开发者提供自助式的工具和工作流
    en: Provides self-service tools and workflows for developers
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 覆盖软件开发的整个流程，而非单一环节
    en: Covers the whole software creation journey, not one step
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 自动化环境搭建、工具配置等重复工作
    en: Automates repetitive tasks such as environment setup and tool configuration
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 提供预先构建的工具集，常建立在 IaaS 或裸机之上
    en: Offers a pre-built toolkit, often on top of IaaS or bare metal
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 围绕开发者需求设计，让其专注写代码
    en: Designed around developers' needs so they can focus on writing code
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: site-reliability-engineering
    boundary:
      zh: SRE 侧重用软件工程方法保障线上系统可靠性，而非为开发者提供自助工具
      en: SRE applies software engineering to keep production reliable, rather than building self-service tools for developers.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 内部开发者平台
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 开发者自助平台
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 给开发用的内部平台
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 平台团队
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: internal developer platform
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: developer self-service platform
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Platform Engineering: build a self-service platform of tools and workflows covering the whole software creation journey, automating repetitive tasks like environment setup so developers can focus on code.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用平台工程（Platform Engineering）：搭建覆盖整个开发流程的自助式工具和工作流，自动化环境搭建等重复任务，让开发者专注写代码。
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
upstream_key: cncf-glossary:platform-engineering
---

Platform engineering is the art of building tools and processes that empower software developers. It's like creating a self-service station specifically designed to meet developers' needs throughout the software creation journey. By providing these tools and workflows, platform engineering helps developers to work faster and more efficiently.

### Problem it addresses

Platform engineering tackles the challenge of slow and inefficient software development. In the past, developers often spent a significant amount of time on repetitive tasks like setting up environments or configuring tools. Platform engineering streamlines these processes, allowing developers to focus on the core task of writing innovative code.

### How it helps

Platform engineering addresses the inefficiencies of software development by providing developers with a pre-built toolkit. This toolkit, often built on top of infrastructure as a service (IaaS) or bare metal, includes tools and automated processes that streamline common tasks. By abstracting away the complexities of infrastructure management, platform engineering allows developers to focus on writing innovative code
