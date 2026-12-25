---
id: mj-fx7ap9tq
slug: collecting-parameter-pattern
name:
  zh: 收集参数模式
  en: Collecting Parameter
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 把同一个集合对象依次传给各方法来收集结果
  en: Passes one mutable collection through several methods so that each adds its results to it, instead of returning separate values.
checklist:
  - id: p1
    zh: 由调用方创建一个集合对象
    en: A single collection object is created by the caller
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 该对象被传入多个方法调用
    en: The same object is passed through multiple method calls
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 各方法把结果加入该集合，而不是各自新建集合
    en: Each method adds its results to the collection instead of creating its own
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 最后由调用方读取汇总结果
    en: The caller reads the aggregated result at the end
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: parameter-object-pattern
    boundary:
      zh: 参数对象是把多个参数打包成一个对象，目的不是收集各方法的输出
      en: Parameter Object bundles many input parameters into one object, rather than collecting outputs from methods.
    src: ai-draft-claude-sonnet-5-5
  - term: collection-pipeline-pattern
    boundary:
      zh: 集合管道是链式变换集合数据，而不是向同一集合累积结果
      en: Collection Pipeline chains transformations over a collection instead of accumulating into a shared one.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Collecting Parameter pattern
    lang: en
    src: java-design-patterns
  - text: Collector
    lang: en
    src: java-design-patterns
  - text: Accumulator
    lang: en
    src: java-design-patterns
  - text: 传一个列表收集结果
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 收集器参数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 累加器参数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 传入集合收集结果
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: pass a list to collect results
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: accumulator parameter
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Collecting Parameter pattern: create one collection object and pass it through each method, so each adds its results to it rather than building its own collection.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用收集参数模式（Collecting Parameter）：创建一个集合对象并依次传入各方法，由各方法把结果加入其中，而不是各自新建集合。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - command-pattern
    - composite-pattern
    - visitor-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  text: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:collecting-parameter
---

A Collecting Parameter is an object, usually a collection, that the caller creates and hands to several methods in turn. Each method adds its results to it. No method has to build and return a collection of its own, and the caller has nothing to merge afterwards.

### In plain words

One list goes round: every method writes its results on it, and the caller reads it at the end.

### When to use

- Several methods each contribute a part of one result.
- A long method that gathers results is split up, and the variable they were gathered in has to reach every part.
- A structure such as a tree is walked, and each node adds to the same result.

### Trade-offs

- The parts of the result need not be merged, and a method that finds nothing simply adds nothing.
- Each method can be tested alone, with an empty collection.
- Methods change an object that belongs to the caller; the name of the parameter should say so.
- When the methods run at the same time, the collection has to be safe for concurrent use.
- For one or two results, returning them is clearer.

Keywords: Accumulation, Data processing, Generic
