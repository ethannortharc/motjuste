---
id: mj-sn0hwgn2
slug: double-dispatch-pattern
name:
  zh: 双重分派
  en: Double Dispatch
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 根据调用者和参数两者的运行时类型选择要执行的方法
  en: Chooses which method to run based on the runtime types of both the receiver and the argument, not just the receiver.
checklist:
  - id: p1
    zh: 方法行为同时取决于接收者和参数的运行时类型
    en: Method behavior depends on the runtime types of both the receiver and the argument
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 第一次调用按接收者分派，接收者再回调参数上的方法
    en: The first call dispatches on the receiver, which then calls back a method on the argument
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 为各种类型组合提供对应的重载方法
    en: Type-specific overloads exist for each combination of types
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 不用 if-else 或 switch 类型判断来选择行为
    en: No if-else or switch type checks are used to choose behavior
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: visitor-pattern
    boundary:
      zh: 访客模式是双重分派的典型应用，用于给对象结构添加操作
      en: Visitor pattern is a common application of double dispatch, used to add operations to an object structure
    src: ai-draft-claude-sonnet-5-5
  - term: strategy-pattern
    boundary:
      zh: 策略模式只按一个被选中的算法对象变化行为，不涉及两个对象的类型组合
      en: Strategy pattern varies behavior by one chosen algorithm object, not by a combination of two object types
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Double Dispatch pattern
    lang: en
    src: java-design-patterns
  - text: Multi-methods
    lang: en
    src: java-design-patterns
  - text: 双分派
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按两个对象类型分派
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 多重分派
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 两个对象的多态
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: dispatch on two object types
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use Double Dispatch: choose the method based on the runtime types of both the receiver and the argument, with the receiver calling back a type-specific method on the argument. Avoid if-else or switch type checks.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用双重分派（Double Dispatch）：根据接收者和参数两者的运行时类型选择方法，由接收者回调参数上对应类型的方法，避免使用 if-else 或 switch 判断类型。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - strategy-pattern
    - visitor-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:double-dispatch
---

The Double Dispatch pattern is used to achieve dynamic polymorphism based on the types of two objects involved in a method call. It allows method behavior to be different based on the combination of the runtime types of both the object on which the method is called and the object being passed as a parameter.

### In plain words

The Double Dispatch design pattern allows a program to select a different function to execute based on the types of two objects involved in a call, enhancing flexibility in handling interactions between them.

### When to use

- When the behavior of a method needs to vary not just based on the object it is called on, but also based on the type of the argument.
- In scenarios where if-else or switch-case type checks against the type of objects are cumbersome and not scalable.
- When implementing operations in domain classes without contaminating their code with complex decision-making logic about other domain classes.

### Trade-offs

- Increases the flexibility of code by handling interaction between objects in a manner that is easy to understand and maintain.
- Adding a new class to the set usually means adding a method for it to all the existing classes.
- Can lead to more complex code structures, especially in languages like Java that do not support this pattern natively.
- May require additional effort in maintaining and extending as new classes are added.

Keywords: Decoupling, Dynamic typing, Polymorphism, Runtime
