---
id: mj-4k7wtgqt
slug: law-of-demeter
name:
  zh: 迪米特法则
  en: Law of Demeter
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 对象只和直接相关的对象交互，不穿透调用链
  en: A design principle that an object should only call methods on itself, its parameters, objects it creates, and its direct components.
checklist:
  - id: p1
    zh: 只和直接朋友交谈：方法只可调用自身、参数、自己创建的对象及直接组成对象的方法，不可调用这些调用返回的对象的方法
    en: 'Only talk to your immediate friends: A method may call methods on: itself, its parameters, objects it creates, and its direct component objects — but not on objects returned by those calls'
  - id: p2
    zh: 火车残骸式调用：a.getB().getC().doSomething() 这类链式调用穿过中间对象，使调用方耦合深层对象图，是典型的违反
    en: 'Train-wreck calls: Chains like a.getB().getC().doSomething() reach through intermediaries and couple the caller to a deep object graph — the classic LoD violation'
  - id: p3
    zh: 告知而非询问：把行为放到拥有数据的对象里，而不是取出数据在外部处理
    en: 'Tell, don''t ask: Push behaviour to the object that owns the data instead of pulling data out and operating on it externally'
  - id: p4
    zh: 封装边界：限制对象内部结构泄露给协作者的程度，内部改动不会向外扩散
    en: 'Encapsulation boundary: LoD limits how much of an object''s internal structure leaks to its collaborators, so internal changes don''t ripple outward'
  - id: p5
    zh: 务实的限度：这是经验法则而非绝对；流式构建器和部分数据管道/查询 DSL 有意链式调用，属合理例外
    en: 'Pragmatic limits: It is a heuristic, not an absolute; fluent builders and some data-pipeline/query DSLs chain deliberately and are reasonable exceptions'
confusables:
  - term: grasp
    boundary:
      zh: GRASP (General Responsibility Assignment Software Patterns) 是一组分配职责的对象设计指南，迪米特法则只管调用范围
      en: GRASP (General Responsibility Assignment Software Patterns) is a broader set of guidelines for assigning responsibilities; LoD only limits who an object may call.
    src: ai-draft-claude-sonnet-5-5
  - term: solid-principles
    boundary:
      zh: SOLID 是五条面向对象设计原则，不专门限制调用链
      en: SOLID is a set of five OO design principles and does not specifically restrict call chains.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Law of Demeter (LoD)
    lang: en
    src: semantic-anchors
  - text: Principle of Least Knowledge
    lang: en
    src: semantic-anchors
  - text: Don't talk to strangers
    lang: en
    src: semantic-anchors
  - text: 最少知识原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 别和陌生人说话
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不要连续点调用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 链式调用别太长
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: avoid long method chains
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Law of Demeter: each method may only call methods on itself, its parameters, objects it creates, and its direct components. Avoid train-wreck chains like a.getB().getC().doSomething(); instead tell the owning object to do the work.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 遵循迪米特法则（Law of Demeter）：方法只能调用自身、参数、自己创建的对象及直接组成对象的方法。避免 a.getB().getC().doSomething() 这类链式调用，改为让拥有数据的对象自己完成。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - solid-principles
    - grasp
    - cohesion-criteria
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:law-of-demeter
---

### Core concepts

- **Only talk to your immediate friends:** A method may call methods on: itself, its parameters, objects it creates, and its direct component objects — but not on objects returned by those calls
- **Train-wreck calls:** Chains like a.getB().getC().doSomething() reach through intermediaries and couple the caller to a deep object graph — the classic LoD violation
- **Tell, don't ask:** Push behaviour to the object that owns the data instead of pulling data out and operating on it externally
- **Encapsulation boundary:** LoD limits how much of an object's internal structure leaks to its collaborators, so internal changes don't ripple outward
- **Pragmatic limits:** It is a heuristic, not an absolute; fluent builders and some data-pipeline/query DSLs chain deliberately and are reasonable exceptions

### When to use

- Reviewing code for hidden coupling and fragile call chains
- Designing object APIs that hide their internal structure
- Teaching encapsulation and "tell, don't ask"
- Guiding refactorings away from train-wreck expressions

### When not to use

- For fluent interfaces / builders where chaining is the intended design
- For immutable value objects and data-query DSLs where traversal is the point

### Key proponents

Ian Holland & Karl Lieberherr (Northeastern University, Demeter Project, 1987); popularized by "The Pragmatic Programmer" (Hunt & Thomas)

Keywords: law-of-demeter, coupling, encapsulation, oop, principle-of-least-knowledge
