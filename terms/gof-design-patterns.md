---
id: mj-sx3xhnfv
slug: gof-design-patterns
name:
  zh: GoF 设计模式（四人组设计模式）
  en: GoF Design Patterns
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 四人组总结的23个面向对象设计模式，分创建、结构、行为三类
  en: A catalog of object-oriented design patterns by the Gang of Four, grouped into creational, structural and behavioral patterns.
checklist:
  - id: p1
    zh: 创建型模式：抽象工厂、建造者、工厂方法、原型、单例——对象创建机制
    en: 'Creational Patterns: Abstract Factory, Builder, Factory Method, Prototype, Singleton — object creation mechanisms'
  - id: p2
    zh: 结构型模式：适配器、桥接、组合、装饰器、外观、享元、代理——对象组合与关系
    en: 'Structural Patterns: Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy — object composition and relationships'
  - id: p3
    zh: 行为型模式：责任链、命令、解释器、迭代器、中介者、备忘录、观察者、状态、策略、模板方法、访问者——对象交互与职责
    en: 'Behavioral patterns: Chain of Responsibility, Command, Interpreter, Iterator, Mediator, Memento, Observer, State, Strategy, Template Method and Visitor, for how objects interact and share responsibility'
  - id: p4
    zh: 模式语言：用共同词汇交流反复出现的设计问题和成熟方案
    en: 'Pattern language: Shared vocabulary for communicating recurring design problems and proven solutions'
  - id: p5
    zh: 组合优于继承：优先用对象组合获得灵活性，而非僵硬的类层级
    en: 'Composition over inheritance: Favor object composition for flexibility over rigid class hierarchies'
  - id: p6
    zh: 面向接口编程：依赖抽象而非具体实现
    en: 'Program to an interface: Depend on abstractions rather than concrete implementations'
  - id: p7
    zh: 为变化而设计：找出设计中会变的部分并封装起来
    en: 'Design for change: Identify what varies in your design and encapsulate it'
confusables:
  - term: solid-principles
    boundary:
      zh: SOLID 是五条面向对象设计原则，不是具体的可复用模式目录
      en: SOLID is a set of five OO design principles, not a catalog of concrete reusable patterns.
    src: ai-draft-claude-sonnet-5-5
  - term: fowler-patterns
    boundary:
      zh: PEAA 是 Fowler 的企业应用架构模式目录，层次比 GoF 的对象级模式更高
      en: PEAA is Fowler's catalog of enterprise application architecture patterns, at a higher level than GoF's object-level patterns.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Gang of Four Design Patterns
    lang: en
    src: semantic-anchors
  - text: Design Patterns
    lang: en
    src: semantic-anchors
  - text: Gang of Four Patterns
    lang: en
    src: semantic-anchors
  - text: 四人组设计模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 23种设计模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 经典设计模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: GoF模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: classic 23 design patterns
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: OOP design patterns book
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply GoF design patterns: pick from the creational, structural and behavioral catalogs, favor composition over inheritance, program to interfaces, and encapsulate what varies.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用 GoF 设计模式（GoF Design Patterns）：从创建型、结构型、行为型模式中选择，优先组合而非继承，面向接口编程，并封装变化的部分。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - solid-principles
    - fowler-patterns
    - clean-architecture
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:gof-design-patterns
---

### Core concepts

- **Creational Patterns:** Abstract Factory, Builder, Factory Method, Prototype, Singleton — object creation mechanisms
- **Structural Patterns:** Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy — object composition and relationships
- **Behavioral Patterns:** Chain of Responsibility, Command, Interpreter, Iterator, Mediator, Memento, Observer, State, Strategy, Template Method, Visitor — object interaction and responsibility
- **Pattern language:** Shared vocabulary for communicating recurring design problems and proven solutions
- **Composition over inheritance:** Favor object composition for flexibility over rigid class hierarchies
- **Program to an interface:** Depend on abstractions rather than concrete implementations
- **Design for change:** Identify what varies in your design and encapsulate it

### When to use

- Object-oriented design requiring proven solutions to recurring problems
- Communicating design decisions using a shared vocabulary
- Teaching object-oriented design principles through concrete examples
- Refactoring code to increase flexibility and reusability

### Criticism and later changes

- Peter Norvig, "Design Patterns in Dynamic Languages" (1996/1998) — 16 of the 23 patterns have a "qualitatively simpler implementation" in Lisp or Dylan than in C++, or vanish into the language entirely: many patterns compensate for missing language features rather than capture universal design wisdom
- Paul Graham, "Revenge of the Nerds" (2002) — recurring patterns may be evidence of "the human compiler at work": "When I see patterns in my programs, I consider it a sign of trouble", a sign the language's abstractions are not powerful enough
- The authors themselves treat the catalog as a 1994 snapshot, not a closed canon: in the 2009 InformIT interview they discuss how they would reorganize and trim it today, the Singleton above all

### Key proponents

Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides ("Design Patterns: Elements of Reusable Object-Oriented Software", 1994)

Keywords: design-patterns, gang-of-four, oop, creational, structural, behavioral
