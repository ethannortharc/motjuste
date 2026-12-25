---
id: mj-5abgmecj
slug: composite-pattern
name:
  zh: 组合模式（Composite）
  en: Composite pattern
type: code-pattern
domains:
  - engineering/patterns/structural
  - engineering/design-principles
definition:
  zh: 把对象组成树，单个对象和一组对象可以用同样的方式处理
  en: Arranges objects in a tree, so that a single object and a group of objects can be used in the same way.
checklist:
  - id: p1
    zh: 对象组织成树，表示部分-整体层次
    en: Objects are organized in a tree representing part-whole hierarchies
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 叶子节点与组合节点共用同一个组件接口
    en: Leaf and composite nodes share a common component interface
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 客户端以统一方式对待单个对象和组合对象
    en: Clients treat individual objects and compositions uniformly
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 组合节点持有子组件并把操作委托给它们
    en: Composite nodes hold child components and delegate operations to them
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: composite-view-pattern
    boundary:
      zh: 组合视图是用子视图按模板拼成主视图的界面模式
      en: Composite View builds a page from subviews arranged by a template; it is a UI-level pattern.
    src: ai-draft-claude-sonnet-5-5
  - term: visitor-pattern
    boundary:
      zh: 访问者模式是在对象结构外部定义作用于各元素的操作，而非构建树结构本身
      en: Visitor pattern defines operations applied to elements of an object structure from outside, rather than building the tree itself.
    src: ai-draft-claude-sonnet-5-5
  - term: decorator-pattern
    boundary:
      zh: 装饰器模式只包装一个对象来动态添加职责，不是表示多子节点的树形整体-部分结构
      en: Decorator pattern wraps a single object to add responsibilities dynamically; it does not model a tree of many children.
    src: ai-draft-claude-sonnet-5-5
  - term: iterator-pattern
    boundary:
      zh: 迭代器模式负责按顺序遍历集合元素，不负责定义树形的整体-部分结构
      en: Iterator traverses a collection's elements sequentially; it does not define the part-whole structure itself.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Object Tree
    lang: en
    src: java-design-patterns
  - text: Composite Structure
    lang: en
    src: java-design-patterns
  - text: 对象树模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 树形结构统一处理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 部分整体模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 文件夹和文件一样用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: treat group like single object
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: GoF Composite Pattern (Structural)
    lang: en
    src: semantic-anchors
  - text: 树形结构模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 整体部分模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 文件夹套文件那种结构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 递归嵌套对象模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: tree of objects pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: part-whole hierarchy pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: treat single and group objects the same
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: 组合模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Composite
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Composite pattern: model the objects as a tree of part-whole hierarchies where leaves and composites share one interface, so clients treat single objects and groups uniformly.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用组合模式（Composite）：把对象建模为表示部分-整体层次的树，叶子与组合节点共用同一接口，使客户端能一致地对待单个对象和对象组合。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 'Use the GoF Composite pattern: model the part-whole hierarchy as a tree where leaf and composite classes share one interface, and composites delegate to their children so clients treat both uniformly.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 GoF 组合模式（Composite Pattern）：把整体-部分层级建模为树，叶子和组合节点共用同一接口，组合节点把操作委托给子节点，使客户端一视同仁地对待二者。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - flyweight-pattern
    - iterator-pattern
    - visitor-pattern
    - gof-design-patterns
    - decorator-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-opus-5-6
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
  text.more: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:composite
merged_from:
  - mj-3f7tsd76
---

The Composite pattern arranges objects in a tree. A single object and a group of objects have the same interface, and an operation on a group is passed on to its parts.

### In plain words

Code that uses the tree need not ask whether it holds one thing or a whole group of things.

### When to use

- You want to represent part-whole hierarchies of objects.
- You want clients to be able to ignore the difference between compositions of objects and individual objects. Clients will treat all objects in the composite structure uniformly.

### Trade-offs

- Simplifies client code, as it can treat composite structures and individual objects uniformly.
- Makes it easier to add new kinds of components, as existing code doesn't need to be changed.
- Can make the design overly general. It might be difficult to restrict the components of a composite.
- Can make it harder to restrict the types of components in a composite.

Keywords: Decoupling, Gang of Four, Object composition, Recursion

### More key points

- Objects form a tree representing a part-whole hierarchy
- Leaf and composite classes share one common interface
- A composite holds child components and delegates operations to them
- Client code treats single objects and compositions the same way
