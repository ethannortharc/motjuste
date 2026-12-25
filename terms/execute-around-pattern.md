---
id: mj-c30eafa7
slug: execute-around-pattern
name:
  zh: 环绕执行（Execute Around）
  en: Execute Around pattern
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 把前后固定的准备和收尾代码封装，中间只传入变化的业务逻辑
  en: 'Wraps a piece of work in the steps that have to run before and after it, so that callers supply only the work itself.'
checklist:
  - id: p1
    zh: 准备和清理代码封装在一个可复用的地方
    en: Setup and cleanup code is encapsulated in one reusable place
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 变化的核心逻辑以回调或 lambda 等形式作为参数传入
    en: The varying core logic is passed in as a parameter, such as a callback or lambda
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 准备在核心逻辑之前执行，清理在其之后执行
    en: Setup runs before and cleanup runs after the core logic
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 即使核心逻辑抛出异常，清理也会执行
    en: Cleanup runs even if the core logic throws an exception
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 调用方不再重复书写样板代码
    en: Callers no longer repeat the boilerplate
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: template-method-pattern
    boundary:
      zh: 模板方法靠子类重写步骤，环绕执行靠传入代码块来填充中间部分
      en: Template Method defers steps to subclasses; Execute Around pattern takes the varying middle as a passed-in block.
    src: ai-draft-claude-sonnet-5-5
  - term: decorator-pattern
    boundary:
      zh: 装饰器用包装对象给同一接口添加职责，而不是把一段代码传进固定流程
      en: Decorator pattern wraps an object to add responsibilities behind the same interface, rather than passing code into a fixed routine.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Around Method Pattern
    lang: en
    src: java-design-patterns
  - text: Resource Block Management
    lang: en
    src: java-design-patterns
  - text: 前后包裹执行
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 自动关闭资源的写法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 把开关资源封装起来
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 回调式资源管理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: wrap code with setup and cleanup
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: pass a lambda into a resource handler
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Execute Around
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Apply the Execute Around pattern: encapsulate the repeated setup and cleanup (e.g. open/close resources) in one method that accepts the core logic as a callback or lambda, and guarantees cleanup even on exceptions.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用 Execute Around（环绕执行）模式：把重复的准备和清理（如打开/关闭资源）封装在一个方法里，核心逻辑以回调或 lambda 传入，并保证异常时也会执行清理。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - template-method-pattern
    - decorator-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-opus-5-6
upstream_key: java-design-patterns:execute-around
---

Real-world business applications often require executing necessary operations before and after the business method invocation. The Execute Around Pattern provides a way to encapsulate these operations, enhancing code readability and reusability.

### In plain words

Execute Around idiom handles boilerplate code before and after business method.

### When to use

- Useful in scenarios requiring repetitive setup and cleanup activities, particularly in resource management (e.g., files, network connections, database sessions).
- Ideal for ensuring proper resource handling and cleanup in the face of exceptions, ensuring resources do not leak.
- Suitable in any application where the same preparation and finalization steps are executed around varying core functionalities.

### Trade-offs

- Reduces boilerplate code by abstracting routine setup and cleanup tasks.
- Increases code clarity and maintainability by separating business logic from resource management.
- Ensures robustness by automatically handling resource cleanup, even in error situations.
- Introduces additional abstraction layers, which might increase complexity and obscure control flow for some developers.
- May require more sophisticated understanding of closures and of passing functions as arguments.

Keywords: Closure, Code simplification, Encapsulation, Functional decomposition, Resource management
