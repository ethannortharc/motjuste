---
id: mj-8cjf5qvt
slug: template-method-pattern
name:
  zh: 模板方法模式
  en: Template Method
type: code-pattern
domains:
  - engineering/patterns/behavioral
  - engineering/design-principles
definition:
  zh: 在父类里定好算法的步骤，把其中几步留给子类实现
  en: Fixes the steps of an algorithm in a base class and leaves some of them for subclasses to fill in.
checklist:
  - id: p1
    zh: 基类用一个方法定义算法的整体步骤顺序
    en: A base class defines the algorithm's overall step sequence in one method
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 不变的步骤只在基类中实现一次
    en: Invariant steps are implemented once in the base class
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 可变步骤是抽象方法或钩子，由子类重写
    en: Variable steps are abstract methods or hooks that subclasses override
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 子类只改步骤行为，不改算法结构
    en: Subclasses change step behavior without changing the algorithm's structure
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: strategy-pattern
    boundary:
      zh: 策略模式用组合在运行时替换整个算法，而不是靠继承重写其中几步
      en: Strategy pattern swaps a whole algorithm at runtime via composition, rather than overriding some steps through inheritance
    src: ai-draft-claude-sonnet-5-5
  - term: factory-method-pattern
    boundary:
      zh: 工厂方法模式把创建对象这一步留给子类，关注的是对象创建而非算法流程
      en: Factory Method defers object creation to subclasses, focusing on creating objects rather than an algorithm's flow
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Template Method pattern
    lang: en
    src: java-design-patterns
  - text: 父类定流程子类填细节
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 模板模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 骨架加子类实现
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 钩子方法模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: base class defines steps, subclass overrides
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: algorithm skeleton with hooks
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: GoF Template Method Pattern (Behavioral)
    lang: en
    src: semantic-anchors
  - text: 父类定流程子类填空
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 算法骨架
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 固定流程可变步骤
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: base class defines steps, subclass fills in
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: skeleton method
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: 模板方法模式（GoF Template Method）
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Template Method pattern: put the algorithm''s step sequence in one base-class method, implement the fixed steps there, and expose the varying steps as abstract methods or hooks that subclasses override without changing the structure.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用模板方法模式（Template Method）：在基类的一个方法中定义算法的步骤顺序，固定步骤在基类实现，可变步骤做成抽象方法或钩子由子类重写，不改变算法结构。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 'Use the GoF Template Method pattern: put the algorithm''s fixed sequence in a base class method, implement invariant steps there, and expose abstract methods or hooks for subclasses to override.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用模板方法模式（GoF Template Method）：在基类方法中固定算法步骤顺序并实现不变部分，把可变步骤暴露为抽象方法或钩子供子类重写。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - factory-method-pattern
    - strategy-pattern
    - subclass-sandbox-pattern
    - gof-design-patterns
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-opus-5-6
  name.zh: ai-draft-claude-sonnet-5-5
  text.more: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:template-method
merged_from:
  - mj-fxarqcpf
---

In the Template Method pattern a method of the base class fixes the order of the steps of an algorithm. Some of the steps are left to subclasses, which fill them in without touching the order.

### In plain words

The Template Method pattern outlines the core steps in the parent class, allowing child classes to tailor detailed implementations, which makes code easier to reuse.

### When to use

- To implement the invariant parts of an algorithm once and leave it up to subclasses to implement the behavior that can vary
- When common behavior among subclasses should be factored and localized in a common class to avoid code duplication. This is a good example of "refactoring to generalize" as described by Opdyke and Johnson. You first identify the differences in the existing code and then separate the differences into new operations. Finally, you replace the differing code with a template method that calls one of these new operations
- To control subclasses extensions. You can define a template method that calls "hook" operations at specific points, thereby permitting extensions only at those points

### Trade-offs

- Promotes code reuse by defining invariant parts of an algorithm in a base class.
- Simplifies code maintenance by encapsulating common behavior in one place.
- Enhances flexibility by allowing subclasses to override specific steps of an algorithm.
- Can lead to an increase in the number of classes, making the system more complex.
- Requires careful design to ensure that the steps exposed to subclasses are useful and meaningful.

Keywords: Abstraction, Code simplification, Decoupling, Extensibility, Gang of Four, Inheritance, Object composition, Polymorphism, Reusability

### More key points

- A base class defines a template method with the fixed algorithm order
- Invariant steps are implemented once in the base class
- Variable steps are abstract methods or hooks
- Subclasses override the steps but not the overall sequence
- Common behavior is factored into the shared base class
