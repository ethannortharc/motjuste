---
id: mj-ynsfq2h5
slug: yagni
name:
  zh: YAGNI（你不会需要它）
  en: YAGNI (You Aren't Gonna Need It)
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 需要时才开发功能，不为想象的未来提前做
  en: 'An Extreme Programming principle: implement functionality only when it is actually needed, not when you merely foresee needing it.'
checklist:
  - id: p1
    zh: 不为假想的未来开发：只在真正需要时实现功能，而非预见可能需要时
    en: 'Don''t build for hypothetical futures: Only implement functionality when it is actually needed, not when you foresee it might be needed'
  - id: p2
    zh: 推测式泛化：为可能永不出现的未来需求构建抽象，属于反模式
    en: 'Speculative generality: Anti-pattern of building abstractions for imagined future requirements that may never materialize'
  - id: p3
    zh: 渐进式设计：让设计随实际需求浮现，需求具体后再演进架构
    en: 'Incremental design: Let design emerge through actual needs; evolve architecture as requirements become concrete'
  - id: p4
    zh: 持有成本：无用代码增加维护负担和复杂度，给整个团队带来认知负担
    en: 'Cost of carry: Unused code adds maintenance burden, increases complexity, and creates cognitive load for the entire team'
  - id: p5
    zh: 删除死代码：果断移除不再服务当前目的的代码
    en: 'Delete dead code: Aggressively remove code that no longer serves a current purpose'
  - id: p6
    zh: 源自极限编程：与 TDD、重构、持续集成并列的 XP 核心实践
    en: 'Extreme Programming origin: Core XP practice alongside TDD, refactoring, and continuous integration'
  - id: p7
    zh: 可逆性：倾向简单、可改的决定，而非过早锁定复杂方案
    en: 'Reversibility: Prefer simple, changeable decisions over premature commitments to complex solutions'
confusables:
  - term: kiss-principle
    boundary:
      zh: KISS 要求系统本身保持简单，不特指推迟未来功能
      en: KISS asks that the system itself stay simple, not specifically deferring future features.
    src: ai-draft-claude-sonnet-5-5
  - term: dry
    boundary:
      zh: DRY 关注消除重复的知识，而非不做未来功能
      en: DRY is about removing duplicated knowledge, not skipping future features.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: You Aren't Gonna Need It
    lang: en
    src: semantic-anchors
  - text: 你不会需要它
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 别过度设计
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不要提前开发
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用到再写
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: don't build it until needed
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: avoid speculative features
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Follow YAGNI (You Aren''t Gonna Need It): implement only what current requirements demand, add no speculative abstractions or unused code, and delete dead code. Let the design evolve as needs become concrete.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 遵循 YAGNI（You Aren't Gonna Need It）：只实现当前需求所需，不做推测性抽象或无用代码，并删除死代码。让设计随需求具体化而演进。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - dry
    - ssot-principle
    - tdd-chicago-school
    - kiss-principle
tasks:
  - id: code-pattern/csv-export
    prompt: 'A product manager asks for a CSV export of the orders table. A teammate proposes a pluggable export framework with a plugin registry that supports CSV, Excel, PDF and future formats. Write your reply to the teammate and the Go code you would write instead. Approach: {{term}}.'
    output: text
    zh: 产品经理要导出订单表为 CSV，同事提议做支持 CSV、Excel、PDF 及未来格式的插件式导出框架，写出你给同事的回复和你会写的 Go 代码，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:yagni
---

### Core concepts

- **Don't build for hypothetical futures:** Only implement functionality when it is actually needed, not when you foresee it might be needed
- **Speculative generality:** Anti-pattern of building abstractions for imagined future requirements that may never materialize
- **Incremental design:** Let design emerge through actual needs; evolve architecture as requirements become concrete
- **Cost of carry:** Unused code adds maintenance burden, increases complexity, and creates cognitive load for the entire team
- **Delete dead code:** Aggressively remove code that no longer serves a current purpose
- **Extreme Programming origin:** Core XP practice alongside TDD, refactoring, and continuous integration
- **Reversibility:** Prefer simple, changeable decisions over premature commitments to complex solutions

### When to use

- Fighting over-engineering and premature abstraction
- Agile projects with iterative delivery and evolving requirements
- Refactoring legacy systems burdened with unused features
- When tempted to add "just in case" functionality or configurability

### Key proponents

Ron Jeffries (coined the phrase), Kent Beck ("Extreme Programming Explained", 1999)

Keywords: yagni, extreme-programming, simplicity, incremental-design, over-engineering
