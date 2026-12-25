---
id: mj-shq3gvw8
slug: money-pattern
name:
  zh: 金额模式（Money）
  en: Money pattern
type: code-pattern
domains:
  - engineering/patterns/structural
definition:
  zh: 把金额和币种封装成一个对象的模式
  en: Encapsulate monetary values and their associated currency in a domain-specific object.
checklist:
  - id: p1
    zh: 金额和币种放在同一个对象里
    en: An amount and its currency are held together in one object
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 金额用整数或十进制类型，不用浮点数
    en: Amounts use integers or decimal types, not floating point
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 加减等运算由该对象提供
    en: Arithmetic operations such as add and subtract live on the object
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 不同币种直接运算会被拒绝或需显式换算
    en: Operations on mismatched currencies are rejected or require explicit conversion
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: value-object-pattern
    boundary:
      zh: 值对象是通用的不可变值对象概念，金额模式是它在金额上的具体应用
      en: Value Object is the general immutable-value concept; Money pattern is its specific application to monetary amounts.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Monetary Value Object
    lang: en
    src: java-design-patterns
  - text: 金额对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 货币值对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 钱和币种打包的类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 避免浮点算钱的写法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: amount and currency class
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: currency-safe money type
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Money
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Money pattern: represent monetary values as an object holding an amount and a currency, store the amount as an integer or decimal (never float), and provide arithmetic and formatting methods.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 Money（金额）模式：用一个对象同时保存金额和币种，金额用整数或十进制类型（不用浮点数），并提供运算和格式化方法。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - value-object-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:money
---

Encapsulate monetary values and their associated currency in a domain-specific object.

### In plain words

The Money pattern encapsulates both an amount and its currency, ensuring financial operations are precise, consistent, and maintainable.

### When to use

- When financial calculations or money manipulations are part of the business logic
- When precise handling of currency amounts is required to avoid floating-point inaccuracies
- When domain-driven design principles and strong typing are desired

### Trade-offs

- Provides a single, type-safe representation of monetary amounts and currency
- Encourages encapsulation of related operations such as addition, subtraction, and formatting
- Avoids floating-point errors by using integers or specialized decimal libraries
- Requires additional classes and infrastructure to handle currency conversions and formatting
- Might introduce performance overhead when performing large numbers of money operations

Keywords: Business, Domain, Encapsulation, Immutable
