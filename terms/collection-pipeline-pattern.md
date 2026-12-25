---
id: mj-b2hs8h6m
slug: collection-pipeline-pattern
name:
  zh: 集合管道模式
  en: Collection Pipeline
type: code-pattern
domains:
  - engineering/patterns/functional
definition:
  zh: 把集合的多个操作串成一条链依次处理
  en: Chains operations so that each takes the output of the previous one and transforms a whole sequence of data.
checklist:
  - id: p1
    zh: 以一组数据集合作为输入
    en: Operates on a collection of data as its input
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 按顺序链式调用多个操作（如 filter、map、reduce）
    en: Chains several operations (e.g. filter, map, reduce) in sequence
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每一步接收上一步的输出并进行转换
    en: Each step takes the previous step's output and transforms it
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 采用声明式写法，说明做什么而非怎么做，常用 Stream API
    en: Written declaratively, stating what to do rather than how, often via a Stream API
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 避免手写循环和可变的中间集合
    en: Avoids manual loops and mutable intermediate collections
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: pipeline-pattern
    boundary:
      zh: 管道模式把数据经过多个独立处理阶段，不限于集合，各阶段常是单独组件
      en: Pipeline pattern passes data through discrete processing stages, not limited to collections, with stages often being separate components
    src: ai-draft-claude-sonnet-5-5
  - term: chain-of-responsibility-pattern
    boundary:
      zh: 责任链是让多个处理者依次尝试处理请求，通常由某一个处理者接手
      en: Chain of Responsibility pattern passes a request along handlers, where typically one handler takes it, rather than transforming a collection step by step
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Collection Pipeline pattern
    lang: en
    src: java-design-patterns
  - text: 链式处理集合
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 流式数据处理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: filter map 链式调用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 集合流水线
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: chained filter map reduce
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: stream operations on a list
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: functional collection chaining
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Collection Pipeline pattern: process the collection by chaining operations such as filter, map and reduce in sequence, each consuming the previous step''s output. Write it declaratively (e.g. with a Stream API) with no manual loops or mutable intermediate collections.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用集合管道模式（Collection Pipeline）：把 filter、map、reduce 等操作按顺序链起来处理集合，每一步接收上一步的输出。采用声明式写法（如 Stream API），不要手写循环或可变的中间集合。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - builder-pattern
    - chain-of-responsibility-pattern
    - strategy-pattern
tasks:
  - id: code-pattern/top-customers
    prompt: 'Write a Java method that takes a list of orders (customer, date, status, and line items with price and quantity) and returns the five customers with the highest revenue from completed orders in the last 30 days. Approach: {{term}}. Reply with the code only.'
    output: code
    zh: 写一个 Java 方法：输入订单列表（客户、日期、状态、带单价和数量的明细），返回近 30 天已完成订单里收入最高的五个客户，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:collection-pipeline
---

The Collection Pipeline design pattern processes collections of data by chaining operations in a sequence. It transforms data declaratively, focusing on what should be done rather than how.

### In plain words

The Collection Pipeline pattern involves processing data through a series of operations. Each operation transforms the data in sequence, akin to an assembly line in a factory, promoting functional programming principles.

### When to use

- When you need to perform a series of transformations on a collection of data.
- When you want to improve readability and maintainability of complex data processing code.
- When working with large datasets where intermediate results should not be stored in memory.

### Trade-offs

- Readability: The code is more readable and declarative, making it easier to understand the sequence of operations.
- Maintainability: Easier to modify or extend the pipeline with additional operations.
- Reusability: Common operations can be abstracted into reusable functions.
- Lazy Evaluation: Some implementations allow for operations to be lazily evaluated, improving performance.
- Performance Overhead: Chaining multiple operations can introduce overhead compared to traditional loops, especially for short pipelines or very large collections.
- Debugging Difficulty: Debugging a chain of operations might be more challenging due to the lack of intermediate variables.
- Limited to Collections: Primarily focused on collections, and its utility might be limited outside of collection processing.

Keywords: Functional decomposition, Data processing, Data transformation, Reactive
