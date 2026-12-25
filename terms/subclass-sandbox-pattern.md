---
id: mj-g6jqz6b6
slug: subclass-sandbox-pattern
name:
  zh: 子类沙盒模式（Subclass Sandbox）
  en: Subclass Sandbox
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 父类备好一组受保护的操作，每个子类只写一个方法，用这些操作拼出自己的行为
  en: A base class declares one method that subclasses implement, building their behaviour from protected operations the base class provides.
checklist:
  - id: p1
    zh: 父类提供一组受保护的操作
    en: The base class provides a set of protected operations
    src: ai-draft-claude-opus-5-6
  - id: p2
    zh: 子类只实现一个抽象方法
    en: Each subclass implements one abstract method
    src: ai-draft-claude-opus-5-6
  - id: p3
    zh: 子类的行为全部由父类提供的操作拼成
    en: A subclass builds its behaviour only from the operations of the base class
    src: ai-draft-claude-opus-5-6
  - id: p4
    zh: 只有父类接触程序的其他部分
    en: Only the base class touches the rest of the program
    src: ai-draft-claude-opus-5-6
confusables:
  - term: template-method-pattern
    boundary:
      zh: 模板方法模式由父类固定步骤顺序，子类填写其中几步；子类沙盒由子类决定顺序，父类只提供可用的操作
      en: Template Method fixes the order of the steps in the base class and lets subclasses fill some in; in a Subclass Sandbox the subclass decides the order and the base class only supplies the operations
    src: ai-draft-claude-opus-5-6
  - term: strategy-pattern
    boundary:
      zh: 策略模式用组合注入可互换算法，而不是靠继承重写
      en: Strategy pattern swaps interchangeable algorithms via composition rather than inheritance overrides.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Subclass Sandbox pattern
    lang: en
    src: java-design-patterns
  - text: 父类备好工具，子类拿来拼
    lang: zh
    src: ai-draft-claude-opus-5-6
  - text: 子类只能用父类给的操作
    lang: zh
    src: ai-draft-claude-opus-5-6
  - text: 技能系统的子类写法
    lang: zh
    src: ai-draft-claude-opus-5-6
  - text: base class provides the toolbox
    lang: en
    src: ai-draft-claude-opus-5-6
  - text: subclasses only use operations of the base class
    lang: en
    src: ai-draft-claude-opus-5-6
snippets:
  - text: 'Use the Subclass Sandbox pattern: the base class offers protected operations and one abstract method. Each subclass implements that method using only those operations, and never calls the rest of the program directly.'
    lang: en
    model: '*'
    src: ai-draft-claude-opus-5-6
  - text: 使用子类沙盒模式（Subclass Sandbox）：父类提供一组受保护的操作和一个抽象方法，子类只实现这个方法，并且只调用这些操作，不直接接触程序的其他部分。
    lang: zh
    model: '*'
    src: ai-draft-claude-opus-5-6
relations:
  related:
    - strategy-pattern
    - template-method-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  text: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-opus-5-6
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:subclass-sandbox
---

In the Subclass Sandbox design pattern, the base class provides a set of protected operations, and each subclass implements one method by combining them.

### In plain words

The base class hands out the tools, and each subclass uses only those tools to write its own behavior.

### When to use

- Use when a base class has many subclasses, such as the spells or skills of a game, and more will be added.
- Applicable when many subclasses need the same operations, and you want to keep them from depending directly on the rest of the program.

### Trade-offs

- Encourages code reuse by allowing shared code in the superclass.
- Simplifies the addition of new behaviors through subclassing.
- Keeps coupling in one place: subclasses depend on the base class, not on the rest of the program.
- Can lead to a large number of subclasses.
- The base class grows with every operation that some subclass needs.
- Every subclass is tied to the base class, so changing one of its operations can affect them all.

Keywords: Abstraction, Code simplification, Decoupling, Extensibility, Game programming, Polymorphism
