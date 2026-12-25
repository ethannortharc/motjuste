---
id: mj-9a20qcmf
slug: locality-of-behaviour
name:
  zh: 行为局部性（Locality of Behaviour）
  en: Locality of Behaviour
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 看一段代码就能知道它做什么，不必跳去别处
  en: A design principle that a unit of code's behavior should be obvious from looking at that code itself.
checklist:
  - id: p1
    zh: 理解一个元素不必打开多个无关文件
    en: Understanding one element does not require opening several unrelated files
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 调用处能清楚看到调用方式和效果
    en: Invocation and effects are obvious at the call site
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 抽象值得其间接成本，而不是只把代码挪走
    en: Abstractions earn their indirection rather than merely moving code elsewhere
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 约定、依赖注入、事件总线、装饰器、生命周期钩子等会按局部性权衡取舍
    en: Indirection mechanisms (convention, DI, event buses, decorators, hooks) are weighed against locality
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: separation-of-concerns
    boundary:
      zh: 关注点分离主张按职责拆开代码，常与把行为放在一处相冲突
      en: Separation of Concerns splits code by responsibility, which can pull behavior apart, opposing co-location.
    src: ai-draft-claude-sonnet-5-5
  - term: data-locality-pattern
    boundary:
      zh: 数据局部性是关于内存访问与缓存性能的，与代码可读性无关
      en: Data Locality pattern concerns memory access and cache performance, not code readability.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Locality of Behavior
    lang: en
    src: semantic-anchors
  - text: 代码就近原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 看一眼就懂的代码
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 行为就近放置
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: LoB
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: code behavior visible in place
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: LoB principle
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: keep behavior next to the element
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Follow Locality of Behaviour: make an element''s behavior understandable from the code at that spot, without hopping across unrelated files. Keep invocation and effects obvious at the call site, and add indirection only when it earns its cost.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 遵循行为局部性（Locality of Behaviour）：让一个元素的行为在其所在代码处就能看懂，不必跨多个无关文件；调用处应清楚体现调用方式和效果，只在值得时才增加间接层。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - separation-of-concerns
    - dry
    - deep-modules
    - solid-srp
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:locality-of-behaviour
---

### When to use

- Reviewing a design where understanding one element requires opening several unrelated files
- Deciding whether an abstraction earns its indirection, or only moves code elsewhere
- Weighing convention-over-configuration, dependency injection, event buses, decorators and lifecycle hooks -- all of which trade locality for other goods
- Arguing about whether a repeated fragment should be extracted at all

### Common misreadings

- *Reading it as anti-abstraction.* A good abstraction leaves its invocation and effects obvious at the call site; that is entirely compatible with the principle.
- *Confusing it with Locality of Reference.* That is a hardware-performance concept about memory access patterns (temporal and spatial locality). The name is a coincidence, not a lineage.
- *Treating co-location as sufficient.* Visible is not the same as understandable -- see Criticism and later changes.
- *Using the abbreviation on its own.* "LoB" reads as "Line of Business" far more often than as this principle.

### Criticism and later changes

- *Co-location makes behaviour visible, not understandable.* John Freeman argues in "Locality of Behavior on its own isn't enough" (January 2023) that a tag such as `<button hx-get="/clicked">` shows *that* something happens, not *what*: "One can only achieve behavior transparency to a certain extent without also taking a minute to name things well."
- *The principle is turned against its own tool.* Chris Done's "A modest critique of Htmx" (August 2024) uses LoB to argue that htmx breaks it: attribute inheritance means behaviour "comes from all the way up there or some other module", so it "is not local". The same objection was raised inside the project in htmx discussion #2835.
- *The sharpest objection is that it renames a trade-off.* On Hacker News, a commenter calls it "such a poorly defined rule -- it's just an invented name for going against separation of concerns". Recorded because it states the strongest form of the counter-position, but the author is pseudonymous, which is weaker evidence than the named critiques above.
- *Adopted beyond htmx, but within one family.* Django (Carlton Gibson, 2024, calling it "a starting point, not a destination") and Laravel (Freek Van der Herten, 2023) have taken it up. These are server-rendered ecosystems adjacent to htmx; adoption into independent textbooks, standards or framework documentation is not established.

Keywords: locality of behaviour, locality of behavior, LoB, htmx, co-location, action at a distance, readability, hypermedia, separation of concerns
