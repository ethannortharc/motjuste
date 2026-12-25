---
id: mj-d8x6kfs9
slug: separation-of-concerns
name:
  zh: 关注点分离
  en: Separation of Concerns
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 把系统按不同职责拆开，各部分可独立思考和修改
  en: A design principle that splits a system into distinct parts, each handling one aspect, so each can be understood and changed independently.
checklist:
  - id: p1
    zh: 系统按方面或职责划分(如展示、业务逻辑、持久化)
    en: The system is divided by aspect or responsibility (e.g. presentation, business logic, persistence).
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每个关注点可脱离其他关注点单独理解和推理
    en: Each concern can be understood and reasoned about without the others.
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 改动一个关注点对其他关注点的波及很小
    en: A change to one concern causes minimal ripple into the others.
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 各部分内部高内聚、彼此低耦合
    en: Parts show high cohesion inside and low coupling between them.
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 它是通用的思维原则，通过分层、模块、MVC或切面实现，而不限于单个类的单一职责
    en: It is a general thinking principle realised by layers, modules, MVC or aspects; it is not limited to one class's single responsibility.
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: solid-srp
    boundary:
      zh: 单一职责原则是在类/模块粒度上的应用，强调只有一个变化理由
      en: 'SRP applies the idea at class/module level: one reason to change.'
    src: ai-draft-claude-sonnet-5-5
  - term: command-query-separation
    boundary:
      zh: CQS 只规定方法要么改状态要么返回值，是更窄的具体分离
      en: 'CQS is a narrower rule: a method either changes state or returns a value.'
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: SoC
    lang: en
    src: semantic-anchors
  - text: 职责分离
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 各管各的
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 拆分关注点
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: split code by responsibility
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: divide system into concerns
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Separation of Concerns: split the code so each module handles one distinct aspect (e.g. presentation, business logic, persistence). Keep cohesion high inside modules and coupling low between them, so one aspect can change without rippling into others.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请应用关注点分离（Separation of Concerns）：让每个模块只处理一个独立方面（如展示、业务逻辑、持久化），模块内高内聚、模块间低耦合，改动一处不波及其他。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - cohesion-criteria
    - unix-philosophy
    - solid-srp
    - dry
    - clean-architecture
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:separation-of-concerns
---

### Core concepts

- **Concern:** A distinct aspect or responsibility of a system — correctness vs. efficiency, business logic vs. presentation, persistence vs. domain rules
- **Isolation:** Each concern is studied, designed, and changed in isolation, so that one aspect can be reasoned about without interference from the others
- **Modularity:** Separating concerns into distinct units is the structural basis for modular software — high cohesion within a unit, low coupling between units
- **Independent change:** When concerns are cleanly separated, a change to one aspect ripples minimally into the others
- **Manifestations:** The principle shows up concretely as layering, modularization, MVC, microservices boundaries, and aspect-oriented programming
- **Relation to information hiding:** David Parnas's information hiding (1972) is the complementary mechanism — Dijkstra separates concerns to *think* clearly, Parnas hides design decisions to *change* safely
- **Relation to SRP:** The Single Responsibility Principle applies Separation of Concerns at the class/module granularity — "a module should have one reason to change"
- **Key Proponent:** Edsger W. Dijkstra coined the term in "On the role of scientific thought" (EWD447, 1974): "the separation of concerns ... even if not perfectly possible, is yet the only available technique for effective ordering of one's thoughts"

### When to use

- Decomposing a system into modules, layers, or services with clear boundaries
- Reviewing code for tangled responsibilities (e.g. business logic mixed with I/O or presentation)
- Justifying architectural seams — why persistence, domain, and UI are kept apart
- Teaching why high cohesion and low coupling matter
- Prompting an LLM to structure code into well-bounded, independently changeable units

Keywords: modularity, cohesion, coupling, srp, information-hiding
