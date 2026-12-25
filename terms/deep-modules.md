---
id: mj-9vb3e8bm
slug: deep-modules
name:
  zh: 深模块
  en: Deep Modules
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 接口简单、内部功能强大的模块
  en: A software unit that offers a small, simple interface while hiding a large amount of functionality behind it.
checklist:
  - id: p1
    zh: 模块深度：所提供功能与接口复杂度之比
    en: 'Module depth: The ratio of benefit (functionality provided) to cost (interface complexity).'
  - id: p2
    zh: 浅模块：公开接口几乎和实现一样复杂的模块
    en: 'Shallow module: A module whose public interface is almost as complex as its implementation.'
  - id: p3
    zh: 接口即成本：公开 API 的每个参数、类型、配置项和副作用都是调用者要付出的认知成本
    en: 'Interface as cost: Every element of a public API — parameters, types, configuration options, side effects — is cognitive cost that every caller must pay.'
  - id: p4
    zh: 信息隐藏：模块应封装易变的设计决策，如数据结构、算法、文件格式和协议
    en: 'Information hiding: Modules should encapsulate design decisions likely to change: data structures, algorithms, file formats, protocols.'
  - id: p5
    zh: 类过多症：Ousterhout 所称把系统拆成大量细小浅类的反模式
    en: 'Classitis: Ousterhout''s term for the anti-pattern of decomposing a system into many tiny, shallow classes.'
  - id: p6
    zh: 层层不同抽象：每个架构层提供的抽象应与下层有实质区别
    en: 'Different layer, different abstraction: Each architectural layer should offer abstractions meaningfully different from the layer below.'
confusables:
  - term: separation-of-concerns
    boundary:
      zh: 关注点分离强调按职责拆分，深模块强调接口窄而功能多、别拆得过碎
      en: Separation of Concerns splits by responsibility; deep modules stress a narrow interface over rich functionality and warn against over-splitting.
    src: ai-draft-claude-sonnet-5-5
  - term: kiss-principle
    boundary:
      zh: KISS 要求整体保持简单，深模块特指用简单接口隐藏复杂实现
      en: KISS says keep things simple generally; deep modules specifically hide complex implementation behind a simple interface.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Module Depth
    lang: en
    src: semantic-anchors
  - text: Deep Classes
    lang: en
    src: semantic-anchors
  - text: 深度模块
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 接口小功能强的模块
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 小接口大功能
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 别拆成一堆小类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: simple interface, powerful implementation
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design deep modules: each should offer powerful functionality behind a small, stable interface, hide design decisions likely to change, and avoid many tiny shallow classes whose interfaces are nearly as complex as their implementations.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 按深模块（Deep Modules）设计：每个模块用小而稳定的接口提供强大功能，隐藏易变的设计决策，避免拆成接口几乎和实现一样复杂的众多小浅类。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - solid-principles
    - kiss-principle
    - separation-of-concerns
    - grasp
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-opus-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:deep-modules
---

### Core concepts

- **Module depth:** The ratio of benefit (functionality provided) to cost (interface complexity). A deep module delivers powerful functionality behind a small, stable interface; a shallow module exposes nearly as much complexity as it contains.
- **Shallow module:** A module whose public interface is almost as complex as its implementation. Shallow modules shift the complexity burden onto callers rather than hiding it — adding interface cost without proportional abstraction benefit.
- **Interface as cost:** Every element of a public API — parameters, types, configuration options, side effects — is cognitive cost that every caller must pay. Deep modules minimise this cost while maximising what they deliver.
- **Information hiding:** Modules should encapsulate design decisions likely to change: data structures, algorithms, file formats, protocols. Those decisions remain invisible to callers, so the interface stays stable even as the implementation evolves.
- **Classitis:** Ousterhout's term for the anti-pattern of decomposing a system into many tiny, shallow classes. Each class adds its own interface to the collective cognitive load without reducing overall implementation complexity.
- **Different layer, different abstraction:** Each architectural layer should offer abstractions meaningfully different from the layer below. A layer that only renames lower-level calls without adding substance is a shallow passthrough and a sign of poor design.

### When to use

- Designing a module's public API — evaluate whether the interface is simpler than the implementation it hides
- Reviewing a proposed class decomposition for whether it reduces complexity or merely redistributes it
- Identifying pass-through methods and wrapper chains that add interface cost without hiding detail
- Instructing an LLM to design APIs or class boundaries with minimal caller-visible surface area
- Choosing between a general-purpose and a special-purpose API — prefer the deeper, more general option

### Criticism and later changes

- Andrey Lebedev, "Not My Philosophy of Software Design" (Medium) — argues that forcing depth into a single class violates the Single Responsibility Principle; the Java I/O example conflates file reading with buffering, two genuinely separate concerns; deep general-purpose classes also resist composition and create coupling that contradicts domain-driven design practice
- "Modules Should Be Deep!" (Software Engineering: A Modern Approach) — adds nuance: String.isEmpty() provides semantic clarity and safe encapsulation despite its trivial implementation, challenging a purely quantitative interpretation of depth; Bertrand Meyer's iceberg metaphor — small visible tip over large submerged base — is cited as a complementary framing

### Key proponents

John Ousterhout ("A Philosophy of Software Design", 2nd ed., Yaknyam Press, 2021; 1st ed. 2018 — Chapter 4: "Modules Should Be Deep")

Keywords: modularity, abstraction, interface, complexity, information-hiding
