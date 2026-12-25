---
id: mj-44cjepw4
slug: factory-method-pattern
name:
  zh: 工厂方法模式
  en: Factory Method
type: code-pattern
domains:
  - engineering/patterns/creational
  - engineering/design-principles
definition:
  zh: 由一个方法负责创建对象，具体创建哪个类由子类决定
  en: Leaves the creation of an object to a method that subclasses override, so that each decides which concrete class is made.
checklist:
  - id: p1
    zh: 基类声明一个用于创建对象的工厂方法
    en: A base class declares a factory method for creating objects
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 子类重写工厂方法以选定具体类
    en: Subclasses override the factory method to choose the concrete class
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 工厂方法返回统一的产品接口或类型
    en: The factory method returns a common product interface or type
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 基类逻辑只通过该接口使用产品
    en: Base class logic uses the product only through that interface
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 每种产品通常对应一个创建者子类
    en: Each product type typically has a matching creator subclass
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: abstract-factory-pattern
    boundary:
      zh: 抽象工厂模式创建一族相关产品，通常靠对象组合，而非单个方法的子类重写
      en: Abstract Factory creates families of related products, usually via object composition rather than overriding a single method.
    src: ai-draft-claude-sonnet-5-5
  - term: factory-pattern
    boundary:
      zh: 工厂模式泛指封装创建逻辑，常是一个根据参数返回对象的方法，不一定依赖子类重写
      en: Factory pattern broadly means encapsulating creation logic, often a parameter-driven method, without necessarily relying on subclass overriding.
    src: ai-draft-claude-sonnet-5-5
  - term: template-method-pattern
    boundary:
      zh: 模板方法模式在父类固定算法骨架、子类填充步骤，工厂方法常是其中的创建步骤
      en: Template Method fixes an algorithm skeleton with subclass-filled steps; a factory method is often one such creation step.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Factory Method pattern
    lang: en
    src: java-design-patterns
  - text: Virtual Constructor
    lang: en
    src: java-design-patterns
  - text: 虚拟构造器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 子类决定创建什么对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 工厂方法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 继承式工厂
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: subclass decides which object to create
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: GoF Factory Method Pattern (Creational)
    lang: en
    src: semantic-anchors
  - text: 用子类造对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: factory method override
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Factory Method pattern: declare a factory method in a base class that returns a common product interface, and let subclasses override it to choose the concrete class.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用工厂方法模式（Factory Method）：在基类中声明返回统一产品接口的工厂方法，由子类重写它来决定具体实例化哪个类。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 'Use the GoF Factory Method pattern: declare a factory method in the creator returning a product interface, and let subclasses override it to instantiate the concrete product.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 GoF 工厂方法模式（Factory Method Pattern）：在创建者中声明返回产品接口的工厂方法，由子类重写它来实例化具体产品。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - abstract-factory-pattern
    - prototype-pattern
    - gof-design-patterns
    - template-method-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-opus-5-6
  name.zh: ai-draft-claude-sonnet-5-5
  text.more: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:factory-method
merged_from:
  - mj-4jsmwkhe
---

In the Factory Method pattern a class leaves the creation of an object to a method. Subclasses override this method and so decide which concrete class is made, while the code that uses the object stays the same.

### In plain words

It provides a way to delegate the instantiation logic to child classes.

### When to use

- Class cannot anticipate the class of objects it must create.
- Class wants its subclasses to specify the objects it creates.
- Classes delegate responsibility to one of several helper subclasses, and you want to localize the knowledge of which helper subclass is the delegate.

### Trade-offs

- The Factory Method Pattern provides hooks for subclasses, enhancing code flexibility and maintainability.
- Connects parallel class hierarchies.
- Eliminates the need to bind application-specific classes into the code. The code only deals with the product interface; hence it can work with any user-defined concrete product classes.
- Can complicate the code by requiring the addition of new subclasses to implement the extended factory methods.

Keywords: Encapsulation, Gang of Four, Instantiation, Object composition, Polymorphism

### More key points

- A creator class declares a factory method that returns a product interface
- Subclasses override the factory method to choose the concrete product
- Creator code uses only the product interface, not concrete classes
- Instantiation is deferred to subclasses
