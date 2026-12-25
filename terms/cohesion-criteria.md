---
id: mj-mb26jk8e
slug: cohesion-criteria
name:
  zh: 内聚性等级
  en: Cohesion Criteria
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 按模块内部元素关联紧密程度划分的七个等级
  en: A graded scale that rates how strongly the elements inside a software module belong together.
checklist:
  - id: p1
    zh: 偶然内聚（1）：元素被随意放在一起，没有有意义的关系
    en: 'Coincidental Cohesion (1): Elements are grouped arbitrarily with no meaningful relationship.'
  - id: p2
    zh: 逻辑内聚（2）：元素做相似的事，由控制标志选择
    en: 'Logical Cohesion (2): Elements perform similar activities selected by a control flag.'
  - id: p3
    zh: 时间内聚（3）：元素因在同一时间执行而被放在一起
    en: 'Temporal Cohesion (3): Elements are grouped because they execute at the same time.'
  - id: p4
    zh: 过程内聚（4）：元素因遵循特定执行顺序而被放在一起
    en: 'Procedural Cohesion (4): Elements are grouped because they follow a specific execution sequence.'
  - id: p5
    zh: 通信内聚（5）：元素操作同一数据，但执行不同操作
    en: 'Communicational Cohesion (5): Elements operate on the same data but perform different operations.'
  - id: p6
    zh: 顺序内聚（6）：前一元素的输出作为后一元素的输入，形成流水线
    en: 'Sequential Cohesion (6): The output of one element serves as input to the next, forming a pipeline.'
  - id: p7
    zh: 功能内聚（7）：每个元素都服务于单一明确的任务
    en: 'Functional Cohesion (7): Every element contributes to a single, well-defined task.'
confusables:
  - term: solid-srp
    boundary:
      zh: 单一职责原则是让类只有一个变化理由的设计规则，不是分级量表
      en: SRP is a design rule that a class has one reason to change, not a graded scale.
    src: ai-draft-claude-sonnet-5-5
  - term: separation-of-concerns
    boundary:
      zh: 关注点分离是把不同关注点拆开的总体原则，不对内聚程度分级
      en: Separation of concerns is a general principle of splitting concerns, with no graded levels.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Cohesion Criteria (Constantine & Yourdon)
    lang: en
    src: semantic-anchors
  - text: Levels of Cohesion
    lang: en
    src: semantic-anchors
  - text: Cohesion Scale
    lang: en
    src: semantic-anchors
  - text: Module Cohesion Types
    lang: en
    src: semantic-anchors
  - text: 内聚度分级
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 模块内聚类型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 内聚七级
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 高内聚低内聚等级
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Assess module cohesion using the seven cohesion criteria, from coincidental (weakest) to functional (strongest). Name the level for each module and aim for functional cohesion.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用七级内聚性等级（Cohesion Criteria）评估模块，从偶然内聚（最弱）到功能内聚（最强），标出每个模块的等级并力求达到功能内聚。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - grasp
    - solid-srp
    - clean-architecture
    - vertical-slice-architecture
tasks:
  - id: code-pattern/util-package
    prompt: |-
      Here are the functions in a Go package called util. Assess how well the functions belong together and propose a new package layout. Approach: {{term}}.

      ```go
      package util

      func FormatDate(t time.Time) string
      func ParseInvoiceCSV(r io.Reader) ([]Invoice, error)
      func SendWelcomeEmail(u User) error
      func Init() // opens the database, loads the config, starts the metrics server, warms the cache
      func Process(kind string, data []byte) error // switches on kind: "invoice", "user", "report"
      func ValidateInvoice(inv Invoice) error
      func InvoiceTotal(inv Invoice) Money
      func RenderInvoicePDF(inv Invoice) ([]byte, error)
      func Retry(n int, f func() error) error
      ```
    output: text
    zh: 评估一个叫 util 的 Go 包里这些函数放在一起是否合理，提出新的分包方案，方法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:cohesion-criteria
---

### Core concepts

- **Coincidental Cohesion (1):** Elements are grouped arbitrarily with no meaningful relationship. Typical sign: utility classes or grab-bag modules.
- **Logical Cohesion (2):** Elements perform similar activities selected by a control flag. Example: a function handling all I/O (read, write, print) chosen by a parameter.
- **Temporal Cohesion (3):** Elements are grouped because they execute at the same time. Example: startup initialization routines bundled together.
- **Procedural Cohesion (4):** Elements are grouped because they follow a specific execution sequence. Example: a function that validates input, then opens a file, then writes a log.
- **Communicational Cohesion (5):** Elements operate on the same data but perform different operations. Example: a module that both validates and formats a customer record.
- **Sequential Cohesion (6):** The output of one element serves as input to the next, forming a pipeline. Example: parse -> validate -> transform.
- **Functional Cohesion (7):** Every element contributes to a single, well-defined task. The ideal. Example: calculateShippingCost() does exactly one thing.

### When to use

- Evaluating module quality during code reviews or refactoring
- Deciding whether to split a class or module that feels too large
- Arguing for refactoring with concrete criteria instead of gut feeling
- Teaching software design: the scale makes abstract quality tangible
- Assessing architecture decisions around module boundaries

### Key proponents

Larry Constantine and Edward Yourdon ("Structured Design", 1979). Further developed by Meilir Page-Jones ("The Practical Guide to Structured Systems Design", 1988).

Keywords: cohesion, coupling, module design, structured design, code quality
