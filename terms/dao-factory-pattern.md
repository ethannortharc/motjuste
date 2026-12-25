---
id: mj-56pgar9n
slug: dao-factory-pattern
name:
  zh: DAO 工厂模式
  en: DAO Factory
type: code-pattern
domains:
  - engineering/patterns/structural
definition:
  zh: 用工厂统一创建数据访问对象，便于切换数据源
  en: Uses a factory to create the objects that read and write storage, letting the application switch between data sources easily.
checklist:
  - id: p1
    zh: 由一个中央工厂创建并返回 DAO 实例
    en: A central factory creates and returns DAO instances
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 调用方依赖 DAO 接口，而非具体实现
    en: Clients depend on DAO interfaces, not concrete implementations
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每种存储类型有各自的具体工厂
    en: Separate concrete factories exist per storage type (e.g. RDBMS, NoSQL, file)
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 业务逻辑中不含持久化代码
    en: Business logic contains no persistence code
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 切换数据源时业务逻辑几乎不用改
    en: Switching data sources requires minimal change to business logic
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: abstract-factory-pattern
    boundary:
      zh: 抽象工厂是通用的创建相关对象族的模式，DAO 工厂是把它专用于创建 DAO
      en: Abstract Factory is the general pattern for creating families of related objects; DAO Factory applies it specifically to creating DAOs
    src: ai-draft-claude-sonnet-5-5
  - term: data-access-object-dao-pattern
    boundary:
      zh: DAO 只负责封装数据访问，不负责决定创建哪种 DAO
      en: DAO only encapsulates data access and does not decide which DAO implementation to create
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: DAO Factory pattern
    lang: en
    src: java-design-patterns
  - text: Factory for Data Access Object strategy using Abstract Factory
    lang: en
    src: java-design-patterns
  - text: 数据访问对象工厂
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: DAO 工厂
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按数据库切换的 DAO 工厂
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 统一创建 DAO 的工厂
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: factory that creates DAOs
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: pluggable data access layer factory
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the DAO Factory pattern: an Abstract Factory returns DAO interfaces for each storage type, so business logic never touches persistence code and data sources can be swapped with minimal change.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 DAO 工厂模式（DAO Factory）：通过抽象工厂为各存储类型返回 DAO 接口，业务逻辑不接触持久化代码，切换数据源时改动最小。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - factory-method-pattern
    - abstract-factory-pattern
    - data-access-object-dao-pattern
    - singleton-pattern
    - service-locator-pattern
    - dependency-injection-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:dao-factory
---

The DAO Factory combines the Data Access Object and Abstract Factory patterns to separate business logic from data access logic, while increasing flexibility when switching between different data sources.

### In plain words

The DAO Factory pattern abstracts the creation of Data Access Objects (DAOs), allowing you to request a specific DAO from a central factory without worrying about its underlying implementation. This makes the code easier to maintain and flexible to change, especially when switching between databases or storage mechanisms.

### When to use

- The application needs to support multiple types of storage (RDBMS, NoSQL, file system, etc.) with minimal changes to business logic.
- You want to abstract and isolate persistence logic from the core application logic.
- You aim to make your data access layer pluggable and easy to extend with new storage technologies.
- You want to enable easier unit testing and dependency injection by providing mock implementations of DAOs.
- Runtime configuration (e.g., via environment variables or application settings) determines which data source to use.

### Trade-offs

- Abstraction of Data Source Logic: Client code interacts only with DAO interfaces, completely decoupled from how and where the data is stored.
- Flexibility in Persistence Strategy: Easily switch between databases (e.g., H2, MongoDB, flat files) by changing the factory configuration.
- Improved Maintainability: Storage logic for each data source is encapsulated within its own DAO implementation and factory, making it easier to update or extend.
- Code Reusability: Common data access logic (e.g., CRUD operations) can be reused across different implementations and projects.
- Testability: DAOs and factories can be mocked or stubbed easily, which supports unit testing and dependency injection.
- Increased Complexity: Introducing abstract DAOs and multiple factory classes adds structural complexity to the codebase.
- Boilerplate Code: Requires defining many interfaces and implementations, even for simple data access needs.
- Less Transparent Behavior: Since clients access DAOs indirectly via factories, understanding the concrete data source behavior may require deeper inspection.

Keywords: Abstraction, Data access, Layer architecture, Persistence
