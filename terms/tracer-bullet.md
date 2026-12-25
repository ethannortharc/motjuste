---
id: mj-seq54q40
slug: tracer-bullet
name:
  zh: 曳光弹开发（Tracer Bullet）
  en: Tracer Bullet
type: methodology
domains:
  - engineering/architecture
definition:
  zh: 先做一条贯穿全系统的薄实现并持续打磨
  en: A thin, working, end-to-end slice of a system built early, then kept and refined, to prove the design works.
checklist:
  - id: p1
    zh: 端到端但轻量：薄切片贯穿最终系统的各个部分，运行在真实基础设施上
    en: 'End-to-end but lightweight: a thin slice that touches all parts of the final system, on real infrastructure, to see whether the direction is right'
  - id: p2
    zh: 用的是真弹药：不同于探针或原型，代码会保留并打磨
    en: 'Real ammo, not blanks: Unlike a spike or prototype, tracer bullet code is *kept and refined*.'
  - id: p3
    zh: 集成反馈快：能很快知道技术栈、服务边界和数据流能否真正协同
    en: 'Immediate feedback on integration: You learn quickly whether your chosen tech stack, service boundaries, and data flow *actually work together*, not just whether each piece works in isolation.'
  - id: p4
    zh: 瞄准、射击、调整：实时看到落点并修正下一轮
    en: 'Aim, fire, adjust: The metaphor is a tracer round in a machine gun — you see where the shot lands in real time and adjust your aim for the next burst.'
  - id: p5
    zh: 功能不求完整：第一发曳光弹有意不完整
    en: 'Not feature-complete: The first tracer is deliberately incomplete.'
  - id: p6
    zh: 重在验证架构而非交付功能：要回答架构是否可行
    en: 'Architecture validation over feature delivery: The primary goal is answering "will this architecture work?", not "is this feature done?".'
  - id: p7
    zh: 迭代修正：后续根据结果调整接口、换库或重划服务边界
    en: 'Iterative refinement: what the first shot shows leads to changed interfaces, other libraries or new service boundaries'
confusables:
  - term: spike-solution
    boundary:
      zh: Spike 是限时的一次性实验，代码用完即弃，而曳光弹代码会保留
      en: A spike is a time-boxed experiment with throwaway code, whereas tracer bullet code is kept.
    src: ai-draft-claude-sonnet-5-5
  - term: walking-skeleton
    boundary:
      zh: 行走骨架是最小可运行的端到端骨架，侧重搭起架子，与曳光弹相近但强调的是骨架本身
      en: A Walking Skeleton is the minimal runnable end-to-end skeleton; it is close but emphasizes the skeleton itself rather than aim-and-adjust feedback.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Tracer Bullet Development
    lang: en
    src: semantic-anchors
  - text: Tracer Code
    lang: en
    src: semantic-anchors
  - text: 先打通全链路的最小实现
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 端到端薄切片
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 曳光弹式开发
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 先跑通整条链路
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: thin end-to-end slice
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: build one working path first
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Build this as a tracer bullet: a thin end-to-end slice through every layer on real infrastructure. Keep and refine the code rather than throwing it away, and focus on validating the architecture, not completing features.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请按曳光弹（Tracer Bullet）方式实现：在真实基础设施上做一条贯穿各层的端到端薄切片。代码要保留并持续打磨，重点是验证架构而非完成功能。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - walking-skeleton
    - spike-solution
    - thin-vertical-slice
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:tracer-bullet
---

### Core concepts

- **End-to-end but lightweight:** Build a thin slice that touches all the pieces of the final system — in realtime, on real infrastructure — to see whether your architectural direction lands where you aimed.
- **Real ammo, not blanks:** Unlike a spike or prototype, tracer bullet code is *kept and refined*. It becomes part of the final system, not throwaway. The distinction: you iterate on it rather than rewrite it.
- **Immediate feedback on integration:** You learn quickly whether your chosen tech stack, service boundaries, and data flow *actually work together*, not just whether each piece works in isolation.
- **Aim, fire, adjust:** The metaphor is a tracer round in a machine gun — you see where the shot lands in real time and adjust your aim for the next burst. Tracer bullets enable rapid directional correction.
- **Not feature-complete:** The first tracer is deliberately incomplete. One feature, end-to-end, good enough to validate the *shape* of the solution without committing to full functionality.
- **Architecture validation over feature delivery:** The primary goal is answering "will this architecture work?", not "is this feature done?".
- **Iterative refinement:** Subsequent tracers refine the aim — adjusting interfaces, choosing different libraries, or repositioning service boundaries based on what the first shot revealed.

### When to use

- Unfamiliar technology stacks where integration risk is unknown
- Complex system boundaries (microservices, event-driven architectures) where interaction patterns are hard to predict
- Exploratory projects where requirements are still being discovered
- When architectural commitments need to be validated before scaling the team
- Projects where early user or stakeholder feedback on the *shape* of the solution is more valuable than a polished prototype

### Key proponents

Andrew Hunt and David Thomas ("The Pragmatic Programmer", 1999; 20th Anniversary Edition 2019)

Keywords: architecture, validation, end-to-end, iterative, direction-finding
