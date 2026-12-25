---
id: mj-f5az04qj
slug: transaction-script-pattern
name:
  zh: 事务脚本（Transaction Script）
  en: Transaction Script
type: code-pattern
domains:
  - engineering/patterns/data-access
definition:
  zh: 每个业务请求对应一个过程，从头到尾处理完
  en: Organizes business logic as one procedure per request, handling it from input to result without a rich domain model.
checklist:
  - id: p1
    zh: 每个业务请求由一个过程从头到尾处理
    en: Each business request is handled by one procedure from start to finish
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 业务逻辑写在过程里，而不是丰富的领域对象模型中
    en: Business logic lives in procedures rather than in a rich domain object model
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 过程自身完成校验、计算和数据库读写
    en: The procedure itself performs validation, calculation and database access
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 适合简单逻辑，需留意各过程间的重复代码
    en: Suited to simple logic; shared code across procedures needs care to avoid duplication
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: domain-model-pattern
    boundary:
      zh: 领域模型把逻辑放进相互协作的领域对象，而非每个请求一个过程
      en: Domain Model puts logic in collaborating domain objects rather than one procedure per request.
    src: ai-draft-claude-sonnet-5-5
  - term: table-module-pattern
    boundary:
      zh: 表模块每张表对应一个实例来处理该表的所有逻辑，而非按请求组织
      en: Table Module uses one instance per table to hold all logic for it, rather than organizing by request.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Transaction Script pattern
    lang: en
    src: java-design-patterns
  - text: Scripted Transactions
    lang: en
    src: java-design-patterns
  - text: 一个请求一个函数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 过程式业务逻辑
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按事务写脚本
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 面向过程的业务层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: one procedure per request
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: procedural business logic
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Transaction Script pattern: implement each business request as a single procedure that validates, computes and persists from start to finish. Keep it for simple logic and extract shared helpers to avoid duplication.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用事务脚本模式（Transaction Script）：每个业务请求用一个过程从头到尾完成校验、计算和持久化。仅用于简单逻辑，并抽出公共辅助函数避免重复。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - domain-model-pattern
    - service-layer-pattern
    - table-module-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:transaction-script
---

The Transaction Script pattern organizes business logic by procedures where each procedure handles a single request from the presentation.

### In plain words

Transaction Script organizes business logic into transactions that the system needs to carry out.

### When to use

- Use when business logic is simple and can be easily organized into individual procedures.
- Suitable for applications with simple transaction requirements or where the logic doesn't justify complex architectures like Domain Model.

### Trade-offs

- Leveraging the Transaction Script pattern enhances code simplicity and accelerates development cycles, especially in startup environments.
- Simple and straightforward to implement.
- Easy to understand and maintain for straightforward business logic.
- Fast development cycle for small applications.
- Can lead to duplicated code if not carefully managed.
- Not suitable for complex business logic; can become unmanageable as the application grows.
- Harder to test in isolation compared to more structured approaches like Domain Model.

Keywords: Business, Data access, Domain, Persistence, Transactions
