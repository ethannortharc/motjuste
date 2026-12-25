---
id: mj-07xjnb13
slug: dry
name:
  zh: DRY（不要重复自己）
  en: DRY (Don't Repeat Yourself)
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 每条知识在系统里只保留一个权威表达
  en: A design principle that every piece of knowledge should have a single, unambiguous, authoritative representation within a system.
checklist:
  - id: p1
    zh: 原则：系统中每一条知识都必须有唯一、明确、权威的表示；一个业务规则、常量或模式只存在于一处
    en: 'The principle: every piece of knowledge, a business rule, a constant or a schema, has one authoritative place in the system'
  - id: p2
    zh: 针对知识而非代码：DRY 针对重复的知识或意图，而不是碰巧相似的文本
    en: 'Knowledge, not code: DRY targets duplicated *knowledge/intent*, not coincidental textual similarity.'
  - id: p3
    zh: 单一事实来源：用派生代替重述，从一个权威定义生成文档、配置、客户端，让改动自动传播
    en: 'Single source of truth: Derive rather than restate — generate docs/config/clients from one authoritative definition so a change propagates instead of being copied'
  - id: p4
    zh: 三次法则：出现第三次再提取共享抽象，而不是第一次（Martin Fowler）
    en: 'Rule of Three: Extract a shared abstraction after the *third* occurrence, not the first (Martin Fowler).'
  - id: p5
    zh: 错误抽象的警示：重复远比错误的抽象便宜（Sandi Metz）
    en: 'The wrong-abstraction caution: "Duplication is far cheaper than the wrong abstraction" (Sandi Metz).'
confusables:
  - term: ssot-principle
    boundary:
      zh: SSOT 强调数据只有一个权威来源，DRY 针对所有重复的知识与意图
      en: SSOT is about one authoritative source for data; DRY covers any duplicated knowledge or intent.
    src: ai-draft-claude-sonnet-5-5
  - term: kiss-principle
    boundary:
      zh: KISS 要求设计保持简单，不专门针对消除重复
      en: KISS asks for simple design and is not specifically about removing duplication.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Don't Repeat Yourself
    lang: en
    src: semantic-anchors
  - text: DRY Principle
    lang: en
    src: semantic-anchors
  - text: 别写重复代码
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 避免重复
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 单一权威表达
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 抽取公共逻辑
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: don't duplicate code
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: avoid repeated logic
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: single place for each rule
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply DRY (Don''t Repeat Yourself): keep each piece of knowledge, such as a rule, constant or schema, in one authoritative place and derive the rest. Dedupe duplicated intent, not merely similar-looking code, and wait for the third occurrence before abstracting.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 遵循 DRY（不要重复自己）：每条知识（规则、常量、模式）只在一处权威定义，其余由其派生。去重针对重复的意图而非外观相似的代码，出现第三次再抽象。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - ssot-principle
    - single-level-of-abstraction-principle
    - kiss-principle
    - yagni
tasks:
  - id: code-pattern/username-rules
    prompt: 'In a web app, the rules for a valid username (3 to 20 characters; letters, digits and underscores; starts with a letter) are written separately in the sign-up form''s JavaScript, the Go API handler, the SQL table constraint and the API documentation. Write a plan to change this, with short code sketches. Approach: {{term}}.'
    output: outline
    zh: 一个网站把用户名规则分别写在前端表单、Go 接口、SQL 约束和接口文档里，写出改进计划并附简短代码草图，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:dry
---

### Core concepts

- **The principle:** "Every piece of knowledge must have a single, unambiguous, authoritative representation within a system." One fact — a business rule, a constant, a schema — lives in exactly one place
- **Knowledge, not code:** DRY targets duplicated *knowledge/intent*, not coincidental textual similarity. Two code fragments that look alike but change for different reasons are not a DRY violation; collapsing them couples unrelated concerns
- **Single source of truth:** Derive rather than restate — generate docs/config/clients from one authoritative definition so a change propagates instead of being copied
- **Rule of Three:** Extract a shared abstraction after the *third* occurrence, not the first (Martin Fowler). Premature de-duplication guesses at an abstraction before the pattern is clear
- **The wrong-abstraction caution:** "Duplication is far cheaper than the wrong abstraction" (Sandi Metz). A bad shared abstraction couples callers and is harder to unwind than the duplication it removed — prefer duplication until the right seam is obvious

### When to use

- Consolidating a business rule, constant, or schema that appears in several places
- Designing a single source of truth (config, types, API contracts) that other artifacts derive from
- Reviewing code for knowledge duplication that causes change to require edits in many spots

### When not to use

- Before the Rule of Three — resist abstracting on the first or second occurrence
- When two similar fragments change for different reasons — coupling them via a shared abstraction is worse than the duplication
- As dogma over readability: a little duplication can beat a leaky, over-general abstraction

### Criticism and later changes

- Sandi Metz, "The Wrong Abstraction" (2016) — overzealous DRY produces abstractions that later requirements don't fit: "duplication is far cheaper than the wrong abstraction"; her advice is to re-introduce the duplication until the right abstraction reveals itself
- The authors themselves concede the principle is widely misread: in the 20th Anniversary Edition (2019), Thomas & Hunt write they "did a poor job of explaining" DRY — it targets duplication of *knowledge and intent*; code deduplication is "a tiny and fairly trivial part" (official chapter extract)
- The corollary both critiques share: two pieces of code that look alike but encode different business knowledge are not a DRY violation — merging them creates coupling, not clarity

### Key proponents

Andy Hunt & Dave Thomas, *The Pragmatic Programmer* (1999)

Keywords: dry, dont-repeat-yourself, duplication, knowledge, abstraction, maintainability
