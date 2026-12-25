---
id: mj-k2epx9cf
slug: agile-software-development
name:
  zh: 敏捷软件开发
  en: Agile Software Development
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 短周期迭代、由团队自己组织工作的一组开发做法
  en: A set of practices that emphasize iterative development cycles and self-organizing teams.
checklist:
  - id: p1
    zh: 工作以短周期反复迭代交付
    en: Work is delivered in short, repeated iterations
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 价值持续、增量地交付，而不是只在最后
    en: Value is delivered continuously and incrementally, not only at the end
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 团队自组织
    en: Teams are self-organizing
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 需求可在每个周期中调整
    en: Requirements can change and are adapted each cycle
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 开发流程本身持续改进
    en: The process itself is improved over time
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: red-green-tdd
    boundary:
      zh: 红绿重构 TDD 是先写失败测试再写代码的具体编码技巧，不是整体项目管理方法
      en: Red/Green TDD is a specific coding technique of writing a failing test first, not an overall project methodology.
    src: ai-draft-claude-sonnet-5-5
  - term: pdca
    boundary:
      zh: PDCA 是计划-执行-检查-改进的通用改进循环，不专指软件开发
      en: PDCA is a general plan-do-check-act improvement cycle, not specific to software development.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 敏捷开发
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 迭代开发
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 小步快跑开发
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Scrum那一套
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不走瀑布的开发方式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: iterative software development
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: agile methodology
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: non-waterfall development
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Agile Software Development: work in short iterations, deliver value incrementally, let the team self-organize, and adapt requirements and process after each cycle.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用敏捷软件开发（Agile Software Development）：以短迭代推进，增量持续交付价值，团队自组织，并在每个周期后调整需求和流程。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.zh: ai-draft-claude-opus-5-6
upstream_key: cncf-glossary:agile-software-development
---

A set of practices that emphasize iterative development cycles and self-organizing teams. In contrast to waterfall-like projects where value is generated only at the very end of a project, agile software development focuses on a continuous, incremental delivery of value and evolutionary improvement of the process itself.

### Problem it addresses

Defining, communicating and understanding requirements for all stakeholders in a software project is very difficult, if not impossible. Yet, customers want their software projects to be delivered on time, in good quality, on budget and on scope. With its cyclical nature, agile software development enables continuous adaptation of requirements and faster adaptation to all other circumstances as opposed to waterfall-like strategies.

### How it helps

Agile software development contains all the phases of traditional (waterfall-like) strategies, like requirements engineering, planning, implementation, review, testing and delivery. The biggest difference is that the whole time span of a software project is sliced into iterations, which each contain all those phases. After each iteration, the created value can be reviewed with the customer and requirements can be adjusted towards the end goal. Additionally the development team retrospects on which actions items to take in order to improve the process itself.
