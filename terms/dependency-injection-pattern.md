---
id: mj-z8nyv3bs
slug: dependency-injection-pattern
name:
  zh: 依赖注入
  en: Dependency Injection
type: code-pattern
domains:
  - engineering/patterns/creational
definition:
  zh: 对象所需的依赖由外部传入，而不是自己创建
  en: Gives an object the things it depends on from outside instead of letting it create them, which keeps code flexible and testable.
checklist:
  - id: p1
    zh: 类的依赖从外部传入，而不是自己创建
    en: A class receives its dependencies from outside instead of creating them itself.
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 依赖通过构造函数、setter 或接口传入
    en: Dependencies are passed via constructor, setter or interface.
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 类依赖抽象，因此实现可以替换
    en: The class depends on abstractions, so implementations can be swapped.
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 单元测试中可以对依赖做 mock 或 stub
    en: Dependencies can be mocked or stubbed in unit tests.
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: service-locator-pattern
    boundary:
      zh: 服务定位器让类主动向注册表查找依赖，而依赖注入是由外部把依赖传入
      en: Service Locator makes the class look up dependencies in a registry, while DI has them pushed in from outside.
    src: ai-draft-claude-sonnet-5-5
  - term: solid-dip
    boundary:
      zh: 依赖倒置原则是让高层依赖抽象的设计原则，依赖注入是实现它的一种具体手段
      en: The Dependency Inversion Principle is a design principle about depending on abstractions, while DI is a concrete technique.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Dependency Injection pattern
    lang: en
    src: java-design-patterns
  - text: Inversion of Control (IoC)
    lang: en
    src: java-design-patterns
  - text: Dependency Inversion
    lang: en
    src: java-design-patterns
  - text: DI
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 依赖由外面传进来
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 控制反转
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不在类里 new 依赖
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: pass dependencies in constructor
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: inject dependencies instead of creating them
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use Dependency Injection: pass a class''s dependencies in from outside, via the constructor, rather than creating them inside. Depend on abstractions so they can be mocked in tests.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用依赖注入（Dependency Injection）：通过构造函数从外部传入类的依赖，而不是在内部创建。依赖抽象，便于在测试中 mock。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - factory-method-pattern
    - abstract-factory-pattern
    - service-locator-pattern
    - singleton-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:dependency-injection
---

To decouple the creation of object dependencies from their usage, allowing for more flexible and testable code.

### In plain words

Dependency Injection separates the creation of the client's dependencies from its own behavior.

### When to use

- When aiming to reduce the coupling between classes and increase the modularity of the application.
- In scenarios where the object creation process is complex or should be separated from the class usage.
- In applications requiring easier unit testing by allowing dependencies to be mocked or stubbed.
- Within frameworks or libraries that manage object lifecycles and dependencies, such as Spring or Jakarta EE (formerly Java EE).

### Trade-offs

- Enhances modularity and separation of concerns.
- Simplifies unit testing by allowing for easy mocking of dependencies.
- Increases flexibility and maintainability by promoting loose coupling.
- Can introduce complexity in the configuration, especially in large projects.
- Might increase the learning curve for developers unfamiliar with Dependency Injection patterns or frameworks.
- Requires careful management of object lifecycles and scopes.

Keywords: Decoupling, Dependency management, Inversion of control
