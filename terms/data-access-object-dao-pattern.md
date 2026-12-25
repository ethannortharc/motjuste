---
id: mj-js40xarw
slug: data-access-object-dao-pattern
name:
  zh: DAO（数据访问对象）
  en: Data Access Object (DAO)
type: code-pattern
domains:
  - engineering/patterns/structural
definition:
  zh: 把数据库读写封装成接口，与业务逻辑分开的模式
  en: Hides all reading and writing of stored data behind an interface, keeping business logic separate from the storage mechanism.
checklist:
  - id: p1
    zh: 对外提供针对存储的数据操作接口（如查询、保存、更新、删除）
    en: Exposes an interface for data operations (e.g. find, save, update, delete) over the storage
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 对数据源的所有访问都封装在 DAO 内部
    en: All access to the data source is encapsulated inside the DAO
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 业务逻辑中没有 SQL、连接管理等数据库相关代码
    en: Business logic contains no database-specific code such as SQL or connection handling
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 更换存储实现时无需修改业务代码
    en: The storage implementation can be swapped without changing business code
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: service-layer-pattern
    boundary:
      zh: 服务层封装业务操作与流程，不直接负责数据存取细节
      en: Service Layer wraps business operations and workflows, not low-level data storage access
    src: ai-draft-claude-sonnet-5-5
  - term: dao-factory-pattern
    boundary:
      zh: DAO 工厂模式负责创建不同存储对应的 DAO，本身不做数据读写
      en: DAO Factory creates DAOs for different storage types and does not read or write data itself
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Data Access Object (DAO) pattern
    lang: en
    src: java-design-patterns
  - text: Data Access Layer
    lang: en
    src: java-design-patterns
  - text: DAO
    lang: en
    src: java-design-patterns
  - text: 数据访问层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 封装数据库操作的类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: DAO层
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 把SQL藏起来的接口
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: database access class
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: persistence abstraction layer
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Data Access Object (DAO) pattern: put all database access behind an interface with methods like find, save, update and delete. Keep SQL and storage details out of business logic so the storage can be swapped.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用数据访问对象（Data Access Object，DAO）模式：把所有数据库访问封装在带有查询、保存、更新、删除方法的接口后面。业务逻辑中不要出现 SQL 和存储细节，以便随时更换存储。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - abstract-factory-pattern
    - factory-pattern
    - service-layer-pattern
    - strategy-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:data-access-object
---

The Data Access Object (DAO) design pattern aims to separate the application's business logic from the persistence layer, typically a database or any other storage mechanism. By using DAOs, the application can access and manipulate data without being dependent on the specific database implementation details.

### In plain words

DAO is an interface we provide over the base persistence mechanism.

### When to use

- There is a need to abstract and encapsulate all access to the data source.
- The application needs to support multiple types of databases or storage mechanisms without significant code changes.
- You want to keep the database access clean and simple, and separate from business logic.

### Trade-offs

- Decoupling: Separates the data access logic from the business logic, enhancing modularity and clarity.
- Reusability: DAOs can be reused across different parts of the application or even in different projects.
- Testability: Simplifies testing by allowing business logic to be tested separately from the data access logic.
- Flexibility: Makes it easier to switch underlying storage mechanisms with minimal impact on the application code.
- Layer Complexity: Introduces additional layers to the application, which can increase complexity and development time.
- Overhead: For simple applications, the DAO pattern might introduce more overhead than necessary.
- Learning Curve: Developers might need time to understand and implement the pattern effectively, especially in complex projects.

Keywords: Abstraction, Data access, Data processing, Decoupling, Layered architecture, Persistence
