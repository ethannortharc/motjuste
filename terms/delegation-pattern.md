---
id: mj-541v9jcb
slug: delegation-pattern
name:
  zh: 委托模式
  en: Delegation pattern
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 对象把某项任务交给另一个辅助对象去做
  en: Lets an object hand responsibility for a task to a helper object.
checklist:
  - id: p1
    zh: 主对象持有一个辅助对象的引用
    en: A primary object holds a reference to a helper object.
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 主对象把特定任务转交给辅助对象，而不是自己完成
    en: The primary object forwards a specific task to the helper instead of doing it itself.
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 复用靠组合而非继承实现
    en: Reuse comes from composition, not inheritance.
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 辅助对象可在运行时被替换
    en: The helper can be swapped for another at runtime.
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: strategy-pattern
    boundary:
      zh: 策略模式专门封装一族可互换的算法，委托是更通用的转交任务机制
      en: Strategy pattern specifically encapsulates a family of interchangeable algorithms, while delegation is the more general hand-off of a task.
    src: ai-draft-claude-sonnet-5-5
  - term: proxy-pattern
    boundary:
      zh: 代理模式的代理与目标接口相同，用于控制访问，而委托只是把任务交给辅助对象
      en: Proxy pattern shares the target's interface and controls access to it, while delegation just hands a task to a helper.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Helper
    lang: en
    src: java-design-patterns
  - text: Surrogate
    lang: en
    src: java-design-patterns
  - text: 委派模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 交给别的对象去做
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 代理干活的写法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 转发给辅助对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: pass task to helper object
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: composition instead of inheritance
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Delegation
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Delegation pattern: have the object hold a helper and forward the task to it instead of inheriting. Keep the helper swappable at runtime.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用委托模式（Delegation）：让对象持有一个辅助对象并把任务转交给它，而不是通过继承实现，并保证辅助对象可在运行时替换。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - composite-pattern
    - strategy-pattern
    - proxy-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:delegation
---

To allow an object to delegate responsibility for a task to another helper object.

### In plain words

Delegation is a design pattern where an object passes on a task to a helper object.

### When to use

- When you want to pass responsibility from one class to another without inheritance.
- To achieve composition-based reuse instead of inheritance-based.
- When you need to use several interchangeable helper classes at runtime.

### Trade-offs

- Reduces subclassing: Objects can delegate operations to different objects and change them at runtime, reducing the need for subclassing.
- Encourages reuse: Delegation promotes the reuse of the helper object's code.
- Increases flexibility: By delegating tasks to helper objects, you can change the behavior of your classes at runtime.
- Runtime Overhead: Delegation can introduce additional layers of indirection, which may result in slight performance costs.
- Complexity: The design can become more complicated since it involves additional classes and interfaces to manage delegation.

Keywords: Decoupling, Delegation, Object composition
