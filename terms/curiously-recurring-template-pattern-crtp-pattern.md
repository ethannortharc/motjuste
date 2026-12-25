---
id: mj-gqg158qw
slug: curiously-recurring-template-pattern-crtp-pattern
name:
  zh: CRTP（奇异递归模板模式）
  en: Curiously Recurring Template Pattern (CRTP)
type: code-pattern
domains:
  - engineering/patterns/structural
definition:
  zh: 子类把自己作为模板参数传给基类
  en: A C++ idiom where a class derives from a base template instantiated with the derived class itself, giving static polymorphism.
checklist:
  - id: p1
    zh: 类继承以自身为参数实例化的模板基类
    en: A class derives from a template instantiated with the derived class itself
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 基类通过转换为派生类型调用派生类方法
    en: Base class calls derived methods via a cast to the derived type
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 多态在编译期解决，不用虚函数
    en: Polymorphism is resolved at compile time without virtual functions
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: template-method-pattern
    boundary:
      zh: 模板方法靠运行时虚函数让子类填充步骤，CRTP 在编译期绑定
      en: Template Method uses runtime virtual overriding for steps; CRTP binds at compile time.
    src: ai-draft-claude-sonnet-5-5
  - term: strategy-pattern
    boundary:
      zh: 策略模式在运行时替换算法对象，CRTP 在编译期确定
      en: Strategy pattern swaps algorithm objects at runtime; CRTP is fixed at compile time.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Curiously Recurring Template Pattern (CRTP) pattern
    lang: en
    src: java-design-patterns
  - text: CRTP
    lang: en
    src: java-design-patterns
  - text: Mixin Inheritance
    lang: en
    src: java-design-patterns
  - text: Recursive Type Bound
    lang: en
    src: java-design-patterns
  - text: Recursive Generic
    lang: en
    src: java-design-patterns
  - text: Static Polymorphism
    lang: en
    src: java-design-patterns
  - text: 子类当模板参数传给父类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 编译期多态
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 静态多态写法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 递归模板继承
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: derived class as template argument of base
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: compile-time polymorphism without virtual
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Curiously Recurring Template Pattern (CRTP): have the class derive from a base template instantiated with itself, and call derived methods via static_cast to get compile-time polymorphism without virtual functions.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用奇异递归模板模式（CRTP）：让类继承以自身实例化的基类模板，在基类中通过 static_cast 调用派生类方法，实现无需虚函数的编译期多态。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - factory-method-pattern
    - strategy-pattern
    - template-method-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:curiously-recurring-template-pattern
---

The Curiously Recurring Template Pattern (CRTP) is a design pattern used to achieve static polymorphism. By having a class derive from a base class template that takes the derived class as its template argument, CRTP enables method overriding and compile-time polymorphic behavior, enhancing efficiency and performance in your applications.

### In plain words

The CRTP ensures that certain methods within a type can accept arguments specific to its subtypes, enabling more efficient and type-safe polymorphic behavior at compile time.

### When to use

- When you need to extend the functionality of a class through inheritance but prefer compile-time polymorphism to runtime polymorphism for efficiency reasons.
- When you want to avoid the overhead of virtual functions but still achieve polymorphic behavior.
- In template metaprogramming to provide implementations of functions or policies that can be selected at compile time.
- You have type conflicts when chaining methods in an object hierarchy.
- You want to use a parameterized class method that can accept subclasses of the class as arguments, allowing it to be applied to objects that inherit from the class.
- You want certain methods to work only with instances of the same type, such as for achieving mutual comparability.

### Trade-offs

- Elimination of virtual function call overhead, enhancing performance.
- Safe reuse of the base class code without the risks associated with multiple inheritances.
- Greater flexibility and extensibility in compile-time polymorphism scenarios.
- Increased complexity in understanding and debugging due to the interplay of templates and inheritance.
- Can lead to code bloat because each instantiation of a template results in a new class.
- Less flexibility compared to runtime polymorphism as the behavior must be determined entirely at compile time.

Keywords: Code simplification, Extensibility, Generic, Idiom, Instantiation, Polymorphism, Recursion
