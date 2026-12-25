---
id: mj-zm4scnz2
slug: context-object-pattern
name:
  zh: 上下文对象模式
  en: Context Object
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 把请求或用户的环境数据打包成一个对象，到处传递
  en: Encapsulate the context (state and behaviors) relevant to the user or the request being processed to decouple application components from the complexities of the environment.
checklist:
  - id: p1
    zh: 有一个专门的对象保存请求或用户的上下文（状态和行为）
    en: A dedicated object holds the request or user context (state and behaviors)
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 需要上下文的组件通过传参获得该对象
    en: The context object is passed to components that need it
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 业务逻辑不直接依赖特定环境的类（如 HTTP 请求类型）
    en: Business logic does not depend on environment-specific classes (e.g. HTTP request types)
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 环境细节只能通过上下文对象的接口访问
    en: Environment details are accessed only through the context object's interface
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: data-transfer-object-dto-pattern
    boundary:
      zh: DTO 只是在层或系统之间搬运数据，通常不含行为，也不代表运行环境
      en: DTO only carries data between layers or systems, usually without behavior, and does not represent the runtime environment
    src: ai-draft-claude-sonnet-5-5
  - term: singleton-pattern
    boundary:
      zh: 单例模式保证全局唯一实例，而上下文对象通常按请求或用户创建并显式传递
      en: Singleton pattern guarantees one global instance, whereas a context object is typically created per request or user and passed explicitly
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Context Object pattern
    lang: en
    src: java-design-patterns
  - text: Context
    lang: en
    src: java-design-patterns
  - text: Context Encapsulation
    lang: en
    src: java-design-patterns
  - text: Context Holder
    lang: en
    src: java-design-patterns
  - text: Encapsulate Context
    lang: en
    src: java-design-patterns
  - text: 把请求信息打包成一个对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 传来传去的上下文对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Context 参数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 环境信息封装对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: pass a context object around
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: request context holder
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: encapsulate environment state in an object
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Context Object pattern: encapsulate request- or user-specific state and behavior in a single context object, and pass it explicitly to components so business logic stays decoupled from environment details.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用上下文对象模式（Context Object）：把与请求或用户相关的状态和行为封装进一个上下文对象，并显式传给需要的组件，使业务逻辑与环境细节解耦。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - singleton-pattern
    - strategy-pattern
    - decorator-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:context-object
---

Encapsulate the context (state and behaviors) relevant to the user or the request being processed to decouple application components from the complexities of the environment. This design pattern helps in managing the application's context efficiently.

### In plain words

Create an object to store and manage context data, and pass this context object wherever needed in the application, ensuring decoupled and cleaner code.

### When to use

- When there is a need to abstract and encapsulate context information to avoid cluttering the business logic with environment-specific code. This is especially useful in web applications for encapsulating request-specific information and in distributed systems for managing user preferences and security credentials.
- In web applications, to encapsulate request-specific information and make it easily accessible throughout the application without passing each piece of it separately between functions or components.
- In distributed systems, to encapsulate contextual information about the task being performed, user preferences, or security credentials, facilitating their propagation across different components and services.

### Trade-offs

- Decoupling: Components and services are decoupled from the specificities of the execution environment, enhancing modularity and maintainability.
- Centralization: Contextual information is centralized in one place, making it easier to manage, access, and debug.
- Flexibility: The pattern allows for flexible and dynamic context management, which can adapt to changes in the environment or requirements.
- Overhead: Introducing a Context Object can add overhead in terms of performance, especially if not implemented efficiently.
- Complexity: If the Context Object is not well-designed, it can become a bloated and complex monolith, difficult to manage and understand.
