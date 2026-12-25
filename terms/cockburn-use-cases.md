---
id: mj-g4cds8ps
slug: cockburn-use-cases
name:
  zh: Cockburn 用例（Cockburn Use Cases）
  en: Cockburn Use Cases
type: methodology
domains:
  - product/requirements
definition:
  zh: 按目标层级与完整模板书写的用例描述方法
  en: A method for writing use cases by Alistair Cockburn, using a fully dressed template, goal levels, scope, and an actor-goal list.
checklist:
  - id: p1
    zh: 每个用例是主要参与者的一个命名目标，以动词短语表述
    en: Each use case is a named goal of a primary actor, written as a verb phrase
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 采用完整模板，含前置条件、触发、主成功场景和扩展等字段
    en: Fully dressed template with fields such as preconditions, trigger, main success scenario and extensions
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 主成功场景为编号步骤；失败与变体以对应步骤编号的扩展列出
    en: Main success scenario is numbered steps; failures and variations are listed as extensions keyed to step numbers
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 每个用例标注目标层级(概要、用户目标、子功能)
    en: Each use case is tagged with a goal level (summary, user goal, subfunction)
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 详细用例之前先有参与者-目标清单和明确的系统范围
    en: An actor-goal list and an explicit system scope come before the detailed cases
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: gherkin
    boundary:
      zh: Gherkin 是 Given/When/Then 的可执行场景语法，不是用例文档模板
      en: Gherkin is an executable Given/When/Then scenario syntax, not a use case document template.
    src: ai-draft-claude-sonnet-5-5
  - term: ears-requirements
    boundary:
      zh: EARS 是单条需求语句的句式模板，不是场景化用例
      en: EARS is a sentence template for single requirements, not scenario-based use cases.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Cockburn Use Cases (Writing Effective Use Cases)
    lang: en
    src: semantic-anchors
  - text: Fully Dressed Use Cases
    lang: en
    src: semantic-anchors
  - text: Goal-Level Use Cases
    lang: en
    src: semantic-anchors
  - text: Cockburn Format
    lang: en
    src: semantic-anchors
  - text: 完整版用例
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按目标层级写用例
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用例写法模板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Cockburn 用例格式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Write these as Cockburn use cases: use the fully dressed format, state the goal level and scope, and start from an actor-goal list.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 按 Cockburn 用例（Cockburn Use Cases）书写：采用完整格式，明确目标层级和范围，并从参与者-目标清单入手。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - gherkin
    - bdd-given-when-then
    - ears-requirements
    - arc42
    - iso-25010
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:cockburn-use-cases
---

### Core concepts

- **Fully Dressed Format:** Named fields, for example scope, level, primary actor, trigger, preconditions, guarantees, main success scenario and extensions
- **Goal Levels:** Summary goals above, user goals at sea level, subfunctions below
- **Scope:** What is being designed is stated for every use case
- **Actor-Goal List:** Who wants what from the system, drawn up before the first use case is written

### When to use

- Discovering what a system needs to do before deciding how to build it — the Actor-Goal List is a fast, structured brainstorm
- Structuring requirements conversations with stakeholders who think in scenarios, not features
- Decomposing a large system into manageable behavioural units at the right granularity (goal-level test)
- Brownfield theory recovery: reconstructing what a system does by writing use cases from observed behaviour
- Feeding downstream artifacts: each use case becomes a natural unit for Activity Diagrams, Gherkin scenarios, and test plans
- Complementing arc42: use cases populate Section 6 (Runtime View) and inform Section 3 (Context and Scope)

### Key proponents

Alistair Cockburn (_Writing Effective Use Cases_, Addison-Wesley, 2001). The book remains the canonical reference; Cockburn also contributed to the Agile Manifesto and Crystal methodologies.

Keywords: use-cases, requirements, goal-levels, fully-dressed, actor-goal-list
