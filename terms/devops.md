---
id: mj-r47k5v12
slug: devops
name:
  zh: 开发运维 (DevOps)
  en: DevOps
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 开发团队从写代码到线上运维全程负责的工作方式
  en: A way of working where one team takes responsibility for software from development through deployment and running it in production.
checklist:
  - id: p1
    zh: 团队负责从开发到生产运维的全过程
    en: Teams own the whole process from development to production operations
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 需要文化和流程的转变，而不仅是技术
    en: Requires a shift in culture and processes, not just technologies
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 工程师负责小组件而非整个功能
    en: Engineers work on small components rather than an entire feature
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 减少团队之间的交接
    en: Fewer handoffs between groups
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 共同负责向客户交付正确的功能
    en: Shared ownership of delivering the right functionality to the customer
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: devsecops
    boundary:
      zh: DevSecOps 在 DevOps 基础上把安全职责也并入同一流程
      en: DevSecOps extends DevOps by folding security responsibilities into the same workflow.
    src: ai-draft-claude-sonnet-5-5
  - term: site-reliability-engineering
    boundary:
      zh: SRE 是用软件工程方法做运维的岗位与学科，而不是团队全程负责的文化
      en: SRE is a discipline applying software engineering to operations, not an ownership culture.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 开发运维一起干
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 谁开发谁运维
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 研发运维一体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 你构建你运行
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: developers also run production
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: dev and ops together
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Follow DevOps: the same team owns development through production operations, working on small components to minimize handoffs. Treat it as a culture and process change, not just tooling.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 遵循 DevOps（开发运维一体化）：同一团队负责从开发到生产运维的全过程，处理小型组件以减少交接。把它当作文化和流程的变革，而不只是工具。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:devops
---

DevOps is a methodology in which teams own the entire process from application development to production operations, hence DevOps. It goes beyond implementing a set of technologies and requires a complete shift in culture and processes. DevOps calls for groups of engineers that work on small components (versus an entire feature), decreasing handoffs – a common source of errors.

### Problem it addresses

Traditionally, in complex organizations with tightly-coupled monolithic apps, work was generally fragmented between multiple groups. This led to numerous handoffs and long lead times. Each time a component or update was ready, it was placed in a queue for the next team. Because individuals only worked on one small piece of the project, this approach led to a lack of ownership. Their goal was to get the work to the next group, not deliver the right functionality to the customer — a clear misalignment of priorities.

By the time code finally got into production, it went through so many developers, waiting in so many queues that it was difficult to trace the origin of the problem if the code didn’t work. DevOps turns this approach upside down.

### How it helps

Having one team own the entire lifecycle of an application results in minimized handoffs, reduce risk when deploying into production, better code quality as teams are also responsible for how code performs in production and increased employee satisfaction due to more autonomy and ownership.
