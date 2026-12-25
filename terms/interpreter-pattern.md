---
id: mj-yyrwt9f3
slug: interpreter-pattern
name:
  zh: 解释器模式
  en: Interpreter pattern
type: code-pattern
domains:
  - engineering/patterns/behavioral
  - engineering/design-principles
definition:
  zh: 用类表示简单语法并解释执行该语言句子的模式
  en: Defines a grammar for a simple language as classes and evaluates its sentences by walking that structure.
checklist:
  - id: p1
    zh: 定义语言语法的表示
    en: Defines a representation of a language's grammar
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 提供使用该表示来解释句子的解释器
    en: Provides an interpreter that uses the representation to interpret sentences
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 适用于简单语法，如算术表达式
    en: Suited to simple grammars such as arithmetic expressions
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 效率要求高或语法复杂时不适用
    en: Not used where efficiency is critical or the grammar is complex
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: composite-pattern
    boundary:
      zh: 组合模式只是把对象组织成树，不负责解释语法含义
      en: Composite pattern only structures objects into a tree and does not interpret a grammar.
    src: ai-draft-claude-sonnet-5-5
  - term: visitor-pattern
    boundary:
      zh: 访问者模式把对树节点的操作从节点类中分离出来，而不是为语法定义解释规则
      en: Visitor pattern moves operations on tree nodes out into separate classes rather than defining grammar rules to interpret.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 语法解释模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 表达式解释器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 解析算术表达式的模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 小语言解释模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: grammar interpreter pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: expression evaluator pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: GoF Interpreter Pattern (Behavioral)
    lang: en
    src: semantic-anchors
  - text: 小型DSL解释
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 语法树求值模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 表达式解析模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: DSL evaluator pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: expression tree interpreter
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Interpreter
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Apply the Interpreter pattern: define a simple grammar as a class hierarchy and add an interpreter that evaluates sentences in it, such as arithmetic expressions. Avoid it for complex grammars or performance-critical code.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用解释器模式（Interpreter）：用类层次表示简单语法，并提供解释器来求值该语言的句子，如算术表达式。语法复杂或性能关键时避免使用。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 'Apply the GoF Interpreter pattern: represent each grammar rule as an expression class, build sentences as an abstract syntax tree, and evaluate them via a shared interpret(context) method with terminal and non-terminal expressions.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请使用 GoF 解释器模式（Interpreter Pattern）：每条语法规则对应一个表达式类，把语句构建为抽象语法树，并通过统一的 interpret(context) 方法求值，区分终结符与非终结符表达式。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - composite-pattern
    - flyweight-pattern
    - gof-design-patterns
    - visitor-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
  text.more: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:interpreter
merged_from:
  - mj-njr53mns
---

The Interpreter design pattern is used to define a grammatical representation for a language and provides an interpreter to handle this grammar. This pattern is useful in scenarios where a specific set of rules or grammar needs to be interpreted and acted upon, such as in arithmetic expressions or scripting languages.

### In plain words

The Interpreter design pattern defines a representation for a language's grammar along with an interpreter that uses the representation to interpret sentences in the language.

### When to use

- The grammar is simple. For complex grammars, the class hierarchy for the grammar becomes large and unmanageable. Tools such as parser generators are a better alternative in such cases. They can interpret expressions without building abstract syntax trees, which can save space and possibly time.
- Efficiency is not a critical concern. The most efficient interpreters are usually not implemented by interpreting parse trees directly but by first translating them into another form. For example, regular expressions are often transformed into state machines. But even then, the translator can be implemented by the Interpreter pattern, so the pattern is still applicable.

### Trade-offs

- Makes it easy to evaluate expressions in a new way, by defining a new operation on the expression classes.
- Implements grammar directly in the language, making it easy to modify or extend.
- Can become complex and inefficient for large grammars.
- Each rule in the grammar results in a class, leading to a large number of classes for complex grammars.

Keywords: Abstraction, Data transformation, Decoupling, Domain, Gang of Four, Polymorphism, Runtime

---

*From [Semantic Anchors](https://github.com/LLM-Coding/Semantic-Anchors) (Apache-2.0)*

Keywords: GoF, design pattern, behavioral, interpreter, grammar, DSL, parsing

### More key points

- Grammar rules are each represented by a class
- Sentences are modeled as an abstract syntax tree of expression objects
- Expressions share a common interpret/evaluate method taking a context
- Terminal and non-terminal expressions are distinguished
