---
id: mj-f68zj82c
slug: bdd-given-when-then
name:
  zh: BDD（行为驱动开发）
  en: BDD (Behavior-Driven Development)
type: methodology
domains:
  - engineering/testing
definition:
  zh: 用「给定-当-则」场景描述行为并作为可执行规格的开发方法
  en: A development approach that specifies system behavior through shared, example-based Given-When-Then scenarios that are also executable tests.
checklist:
  - id: p1
    zh: Given-When-Then：结构化场景格式——给定前置条件，当某动作发生，则得到预期结果
    en: 'Given-When-Then: Structured scenario format — Given a precondition, When an action occurs, Then an expected outcome results'
  - id: p2
    zh: 实例化需求：用具体示例作为定义系统行为的可执行规格
    en: 'Specification by Example: Concrete examples as executable specifications that define system behavior'
  - id: p3
    zh: 三个朋友：开发、测试与业务代表共同参与的协作探讨会
    en: 'Three Amigos: Collaborative discovery sessions between developer, tester, and business representative'
  - id: p4
    zh: Gherkin 语法：编写人可读、机器可执行场景的领域专用语言
    en: 'Gherkin syntax: Domain-specific language for writing human-readable, machine-executable scenarios'
  - id: p5
    zh: 活文档：测试本身就是始终最新的系统文档
    en: 'Living documentation: Tests that serve as always-current system documentation'
  - id: p6
    zh: 由外向内规格：从期望的业务行为出发，逐步深入实现
    en: 'Outside-in specification: Start from desired business behavior, work inward to implementation'
  - id: p7
    zh: 通用语言：场景中沟通技术与业务人员的共享词汇
    en: 'Ubiquitous language: Shared vocabulary bridging technical and business stakeholders in scenarios'
  - id: p8
    zh: 探索工作坊：实现前通过示例梳理需求的结构化讨论
    en: 'Discovery workshops: Structured conversations to uncover requirements through examples before implementation'
confusables:
  - term: gherkin
    boundary:
      zh: Gherkin 只是 BDD 工具使用的场景书写语法，不是整套方法
      en: Gherkin is only the scenario syntax BDD tools use, not the whole methodology.
    src: ai-draft-claude-sonnet-5-5
  - term: tdd-london-school
    boundary:
      zh: TDD 伦敦学派是开发者层面用 mock 的由外向内单元测试，不强调业务共同参与的场景
      en: TDD London School is a developer-level outside-in practice using mocks, without BDD's shared business scenarios.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Specification by Example
    lang: en
    src: semantic-anchors
  - text: Executable Specifications
    lang: en
    src: semantic-anchors
  - text: 给定当则测试
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用场景写需求的测试方法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 业务人员能看懂的测试
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Given When Then
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: given when then tests
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: scenario-based specification
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: tests written in plain language
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use BDD: write behavior as Given-When-Then scenarios in Gherkin, derived from Three Amigos discussions, using ubiquitous language so they serve as executable specifications and living documentation.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 BDD（行为驱动开发）：通过三个朋友讨论，用通用语言以 Gherkin 编写 Given-When-Then 场景，使其成为可执行规格和活文档。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - tdd-london-school
    - tdd-chicago-school
    - user-story-mapping
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:bdd-given-when-then
---

### Core concepts

- **Given-When-Then:** Structured scenario format — Given a precondition, When an action occurs, Then an expected outcome results
- **Specification by Example:** Concrete examples as executable specifications that define system behavior
- **Three Amigos:** Collaborative discovery sessions between developer, tester, and business representative
- **Gherkin syntax:** Domain-specific language for writing human-readable, machine-executable scenarios
- **Living documentation:** Tests that serve as always-current system documentation
- **Outside-in specification:** Start from desired business behavior, work inward to implementation
- **Ubiquitous language:** Shared vocabulary bridging technical and business stakeholders in scenarios
- **Discovery workshops:** Structured conversations to uncover requirements through examples before implementation
- **Key Proponent:** Dan North ("Introducing BDD", 2006), creator of JBehave which influenced Cucumber's design (Cucumber created by Aslak Hellesøy, 2008)

### When to use

- Cross-functional teams needing shared understanding of requirements
- Systems where business rules are complex and need clear documentation
- Projects requiring executable acceptance criteria
- Bridging communication gaps between technical and non-technical stakeholders

Keywords: bdd, gherkin, cucumber, specification-by-example, three-amigos, given-when-then, living-documentation
