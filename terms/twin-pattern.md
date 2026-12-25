---
id: mj-90w4tcyv
slug: twin-pattern
name:
  zh: 孪生模式（Twin）
  en: Twin pattern
type: code-pattern
domains:
  - engineering/patterns/structural
definition:
  zh: 用两个互相协作的子类模拟多重继承的设计模式
  en: Simulates multiple inheritance in a language that lacks it, using two linked subclasses that collaborate through each other.
checklist:
  - id: p1
    zh: 两个紧密耦合的子类共同构成有两端的孪生类
    en: Two closely coupled subclasses act together as one twin class with two ends
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 两个子类各自继承一个父类
    en: Each of the two subclasses inherits from its own parent class
    src: ai-draft-claude-opus-5-6
  - id: p3
    zh: 两者互相持有引用，把不归自己管的调用转给对方
    en: Each holds a reference to the other and passes on the calls that the other handles
    src: ai-draft-claude-opus-5-6
  - id: p4
    zh: 用于语言不支持多重继承的场合
    en: Used where the language has no multiple inheritance
    src: ai-draft-claude-opus-5-6
confusables:
  - term: bridge-pattern
    boundary:
      zh: 桥接模式把抽象与实现分成两条独立变化的层次，而不是两个互相配对的子类
      en: Bridge pattern splits abstraction and implementation into two independently varying hierarchies, not two paired subclasses
    src: ai-draft-claude-sonnet-5-5
  - term: adapter-pattern
    boundary:
      zh: 适配器模式把一个类的接口转换成另一个接口，而不是让两个类成对协作
      en: Adapter pattern converts one class's interface into another, rather than pairing two classes to cooperate
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 双子类协作模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 孪生类模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 双胞胎设计模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: twin class pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: two coupled subclasses
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Twin
    lang: en
    src: java-design-patterns
  - text: 没有多重继承时的替代办法
    lang: zh
    src: ai-draft-claude-opus-5-6
  - text: multiple inheritance with two linked objects
    lang: en
    src: ai-draft-claude-opus-5-6
snippets:
  - text: 'Use the Twin pattern: write two subclasses, each with its own parent class, and give each a reference to the other. Together they act as one object with both parents, and each passes on the calls that the other handles.'
    lang: en
    model: '*'
    src: ai-draft-claude-opus-5-6
  - text: 使用孪生模式（Twin）：写两个子类，各自继承一个父类，并互相持有对方的引用。两者合起来像一个有两个父类的对象，不归自己管的调用转给对方。
    lang: zh
    model: '*'
    src: ai-draft-claude-opus-5-6
relations:
  related:
    - adapter-pattern
    - bridge-pattern
    - proxy-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  text: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:twin
---

The Twin design pattern imitates multiple inheritance in a language that does not have it. Two linked objects, each with its own parent class, act together as one.

### In plain words

It provides a way to form two closely coupled subclasses that can act as a twin class having two ends.

### When to use

- Use when a class would have to inherit from two parents, and the language allows only one.

### Trade-offs

- The two halves are closely coupled: each refers to the other, and they have to be created and linked together.
- Two parent classes can be reused as they are, without changing either of them.
- Calls passed from one half to the other add a little overhead.
- Can lead to code duplication if not managed properly.
- Increased complexity in managing the interaction between twin classes.

Keywords: Inheritance, Object composition
