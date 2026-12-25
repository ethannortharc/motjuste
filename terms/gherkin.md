---
id: mj-6af4aqsm
slug: gherkin
name:
  zh: Gherkin（行为描述语法）
  en: Gherkin
type: methodology
domains:
  - engineering/testing
definition:
  zh: 用接近自然语言写可执行测试场景的结构化语法
  en: A structured plain-language syntax for writing executable test scenarios that business people and testers can both read.
checklist:
  - id: p1
    zh: Feature：对软件功能的顶层描述，归集描述预期行为的相关场景
    en: 'Feature: Top-level description of a software capability, grouping related scenarios that describe expected behavior'
  - id: p2
    zh: Scenario：系统在特定情形下应有行为的具体示例，由一系列步骤写成
    en: 'Scenario: A concrete example of how the system should behave in a specific situation, written as a sequence of steps'
  - id: p3
    zh: Given-When-Then 步骤：Given 设定前置条件，When 描述动作，Then 断言预期结果；And/But 用于延续任一步骤
    en: 'Given-When-Then steps: Structured step types — Given establishes preconditions, When describes an action, Then asserts the expected outcome; And/But extend any step type'
  - id: p4
    zh: Background：同一特性文件中所有场景共用的步骤，在每个场景前执行
    en: 'Background: A set of steps shared across all scenarios in a feature file, executed before each scenario'
  - id: p5
    zh: Scenario Outline / Examples：带数据表的参数化场景模板，可用多组输入测试同一行为
    en: 'Scenario Outline / Examples: Parameterized scenario template with a data table, allowing the same behavior to be tested with multiple input sets'
  - id: p6
    zh: Docstrings 与 Data Tables：附在步骤上的多行字符串和表格数据，用于更丰富的输入
    en: 'Docstrings and Data Tables: Inline multi-line strings and tabular data attached to steps for richer input specification'
  - id: p7
    zh: 多语言支持：Gherkin 关键字有 70 多种语言版本，非英语团队可用母语编写场景
    en: 'Natural language support: Gherkin keywords are translated into 70+ human languages, enabling non-English teams to write scenarios in their native language'
  - id: p8
    zh: 既可读又可执行：场景既是给干系人看的文档，也是由步骤定义驱动的可执行测试
    en: 'Human-readable and machine-executable: Scenarios serve as both documentation for stakeholders and executable tests driven by step definitions in the implementation language'
confusables:
  - term: bdd-given-when-then
    boundary:
      zh: BDD 是用示例描述行为的开发方法，Gherkin 只是写这些示例的具体语法
      en: BDD is the development approach of specifying behavior by example; Gherkin is just the concrete syntax for writing those examples.
    src: ai-draft-claude-sonnet-5-5
  - term: arrange-act-assert
    boundary:
      zh: Arrange-Act-Assert 是组织单个单元测试代码的三段结构，不是独立的场景描述语言
      en: Arrange-Act-Assert structures the code body of a single unit test; it is not a separate scenario-description language.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Cucumber DSL
    lang: en
    src: semantic-anchors
  - text: BDD Scenario Language
    lang: en
    src: semantic-anchors
  - text: Given When Then 写法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Cucumber 测试语法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 行为驱动场景语言
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用英语写测试用例的语法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Given When Then syntax
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Cucumber feature file language
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Write the acceptance criteria in Gherkin: a Feature containing Scenarios made of Given/When/Then steps (And/But to extend). Use Background for shared setup and Scenario Outline with Examples for parameterized cases.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用 Gherkin 编写验收标准：一个 Feature 包含若干 Scenario，由 Given/When/Then 步骤组成（可用 And/But 延续）。共用前置用 Background，参数化用例用 Scenario Outline 加 Examples。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - bdd-given-when-then
    - ears-requirements
    - tdd-london-school
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:gherkin
---

Gherkin is the structured, plain-language syntax used by Behaviour-Driven Development tools such as Cucumber to write executable specifications. Scenarios follow a Given/When/Then form — context, action, outcome — so the same text serves as readable acceptance criteria for stakeholders and as automated tests.

### Core concepts

- **Feature:** Top-level description of a software capability, grouping related scenarios that describe expected behavior
- **Scenario:** A concrete example of how the system should behave in a specific situation, written as a sequence of steps
- **Given-When-Then steps:** Structured step types — Given establishes preconditions, When describes an action, Then asserts the expected outcome; And/But extend any step type
- **Background:** A set of steps shared across all scenarios in a feature file, executed before each scenario
- **Scenario Outline / Examples:** Parameterized scenario template with a data table, allowing the same behavior to be tested with multiple input sets
- **Docstrings and Data Tables:** Inline multi-line strings and tabular data attached to steps for richer input specification
- **Natural language support:** Gherkin keywords are translated into 70+ human languages, enabling non-English teams to write scenarios in their native language
- **Human-readable and machine-executable:** Scenarios serve as both documentation for stakeholders and executable tests driven by step definitions in the implementation language
- **Key Proponent:** Aslak Hellesøy (creator of Cucumber and the Gherkin language, 2008); influenced by Dan North's BDD and JBehave

### When to use

- Defining acceptance criteria collaboratively between developers, testers, and business stakeholders
- Creating living documentation that stays synchronized with the system's behavior
- Writing automated acceptance tests that non-technical stakeholders can read and verify
- Projects adopting Behavior-Driven Development (BDD) with tools like Cucumber, SpecFlow, or Behave

Keywords: gherkin, bdd, cucumber, given-when-then, specification-by-example, dsl, acceptance-testing, living-documentation
