---
id: mj-70fjfsmt
slug: data-transfer-object-dto-pattern
name:
  zh: DTO（数据传输对象）
  en: Data Transfer Object (DTO)
type: code-pattern
domains:
  - engineering/patterns/structural
definition:
  zh: 把一批数据装进一个简单对象一次传过去，减少远程调用的次数
  en: A plain object that carries a bundle of data between layers or across a network, to cut the number of calls.
checklist:
  - id: p1
    zh: 把多个数据字段聚合到一个对象中
    en: Aggregates multiple data fields into a single object
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 只承载数据，不含业务逻辑
    en: Carries data only, with no business logic
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 可序列化，便于跨网络或跨层传输
    en: Is serializable so it can be sent across a network or layer boundary
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 一次传输取代多次方法或远程调用
    en: One transfer replaces several separate method or remote calls
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: data-access-object-dao-pattern
    boundary:
      zh: DAO 封装数据库访问操作，本身有读写行为；DTO 只是装数据的载体
      en: DAO encapsulates database access operations and behavior; a DTO is merely a data carrier.
    src: ai-draft-claude-sonnet-5-5
  - term: facade-pattern
    boundary:
      zh: 外观模式为子系统提供统一的简化接口，传递的是调用而不是打包数据
      en: Facade pattern offers a simplified unified interface to a subsystem; it wraps calls, not data.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Data Transfer Object (DTO) pattern
    lang: en
    src: java-design-patterns
  - text: Transfer Object
    lang: en
    src: java-design-patterns
  - text: Value Object
    lang: en
    src: java-design-patterns
  - text: 数据传输对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 打包数据的传输类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 接口返回的数据包
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 前后端传数据的对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 传输用的数据类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: object that bundles data for one call
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a Data Transfer Object (DTO): a plain, serializable object that bundles the needed fields and carries no business logic, so one call or transfer between layers or over the network returns everything required.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用数据传输对象（DTO）：一个只装数据、不含业务逻辑、可序列化的对象，把所需字段打包，使层间或网络间一次调用就能传完。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - composite-entity-pattern
    - facade-pattern
    - service-layer-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:data-transfer-object
---

The Data Transfer Object (DTO) pattern is used to transfer data between software application subsystems or layers, particularly in the context of network calls or database retrieval. It reduces the number of method calls by aggregating the data in a single transfer.

### In plain words

Using DTO, relevant information can be fetched with a single backend query.

### When to use

- When you need to optimize network traffic by reducing the number of calls, especially in a client-server architecture.
- In scenarios where batch processing of data is preferred over individual processing.
- When working with remote interfaces, to encapsulate the data transfer in a serializable object that can be easily transmitted.

### Trade-offs

- Reduces network calls, thereby improving application performance.
- Decouples the client from the server, leading to more modular and maintainable code.
- Simplifies data transmission over the network by aggregating data into single objects.
- Introduces additional classes into the application, which may increase complexity.
- Can lead to redundant data structures that mirror domain models, potentially causing synchronization issues.
- May encourage design that leads to an anemic domain model, where business logic is separated from data.

Keywords: Client-server, Data transfer, Decoupling, Layered architecture, Optimization
