---
id: mj-nkw51rv6
slug: ssot-principle
name:
  zh: SSOT（单一事实来源）
  en: SSOT (Single Source of Truth)
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 每份数据只认一个权威出处，其他都从它派生
  en: A principle that each piece of data has one authoritative location, and all other copies or views derive from it.
checklist:
  - id: p1
    zh: 概念性原则：重点是确立数据的可信度与权威性
    en: 'Conceptual principle: Focuses on establishing trust and authority for data'
  - id: p2
    zh: 权威来源：每项数据只有一个规范、可信的位置
    en: 'Authoritative source: One canonical, trusted location for each piece of data'
  - id: p3
    zh: 数据完整性：所有使用方都引用同一个可信来源
    en: 'Data integrity: All consumers reference the same trusted source'
  - id: p4
    zh: 版本控制：单一来源保证版本一致
    en: 'Version control: Single source ensures consistent versioning'
  - id: p5
    zh: 派生数据：其他表示形式都由该单一来源派生
    en: 'Derived data: Other representations are derived from the single source'
  - id: p6
    zh: 可信可靠：出现冲突时以该来源为准
    en: 'Trust and reliability: The source is the definitive version when conflicts arise'
  - id: p7
    zh: 记录系统：关键业务信息的主要数据存储
    en: 'System of record: The primary data store for critical business information'
  - id: p8
    zh: 组织实践：应用于架构和业务流程层面
    en: 'Organizational practice: Applied at the architecture and business process level'
confusables:
  - term: dry
    boundary:
      zh: DRY 针对代码和知识的重复，要求不重复表达；SSOT 针对数据的权威出处，规定冲突时以谁为准
      en: DRY is about not duplicating knowledge or code, while SSOT is about which single location is the authority for data when copies conflict.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Single Source of Truth
    lang: en
    src: semantic-anchors
  - text: 唯一数据源
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 单一数据源
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 数据只认一个出处
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 以这份为准的数据
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 唯一真相来源
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: one canonical data source
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: single authoritative source
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: one place for each piece of data
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the SSOT (Single Source of Truth) principle: keep one canonical, authoritative location for each piece of data. All consumers must read from it, other representations must be derived from it, and it wins on conflict.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请应用单一事实来源（SSOT）原则：每项数据只保留一个规范、权威的存放位置。所有使用方都从它读取，其他形式都由它派生，冲突时以它为准。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - dry
    - single-level-of-abstraction-principle
    - separation-of-concerns
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:ssot-principle
---

### Core concepts

- **Conceptual principle:** Focuses on establishing trust and authority for data
- **Authoritative source:** One canonical, trusted location for each piece of data
- **Data integrity:** All consumers reference the same trusted source
- **Version control:** Single source ensures consistent versioning
- **Derived data:** Other representations are derived from the single source
- **Trust and reliability:** The source is the definitive version when conflicts arise
- **System of record:** The primary data store for critical business information
- **Organizational practice:** Applied at the architecture and business process level

### When to use

- Designing data architecture for enterprise systems
- Establishing documentation standards and knowledge bases
- Building data pipelines and ETL processes
- Implementing microservices with clear data ownership
- Creating audit trails and ensuring compliance
- Resolving conflicts between multiple data sources

Keywords: SSOT, single source of truth, data consistency, canonical source, DRY
