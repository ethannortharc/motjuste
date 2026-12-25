---
id: mj-vakq41fs
slug: abstract-document-pattern
name:
  zh: 抽象文档模式
  en: Abstract Document pattern
type: code-pattern
domains:
  - engineering/patterns/structural
definition:
  zh: 用统一接口给树形文档对象动态挂载属性
  en: A structure for handling tree-like documents, where every node shares one interface and can carry arbitrary named properties.
checklist:
  - id: p1
    zh: 对象用按名称索引的映射存储属性，而非固定字段
    en: Objects store properties in a map keyed by name rather than fixed fields
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 统一的文档接口提供读取、写入和获取子节点的操作
    en: A common document interface offers get, put and children access
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 子文档嵌套形成树形结构
    en: Child documents are nested, forming a tree structure
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 类型化视图包装映射，通过接口暴露具体属性
    en: Typed views wrap the map to expose specific properties through interfaces
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: abstract-factory-pattern
    boundary:
      zh: 抽象工厂模式用于创建一族相关对象，不负责存放动态属性或树形数据
      en: Abstract Factory creates families of related objects, and does not store dynamic properties or tree data
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 动态属性文档模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 属性映射树模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 无类型文档对象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 键值树结构模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: dynamic properties tree pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: document with attached properties
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Abstract Document
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Abstract Document pattern: define a common document interface that stores properties in a key-value map and nests child documents in a tree, with typed views on top for specific properties.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用抽象文档模式（Abstract Document）：定义统一的文档接口，用键值映射存储属性，并嵌套子文档形成树，再用类型化视图暴露具体属性。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:abstract-document
---

The Abstract Document design pattern is a structural design pattern that provides a consistent way to handle hierarchical and tree-like data structures by defining a common interface for various document types. It separates the core document structure from specific data formats, enabling dynamic updates and simplified maintenance.

### In plain words

Abstract Document pattern allows attaching properties to objects without them knowing about it.

### When to use

- Content Management Systems (CMS): In a CMS, you might have various types of content such as articles, images, videos, etc. Each type of content could have shared attributes like creation date, author, and tags, while also having specific attributes like image dimensions for images or video duration for videos.
- File Systems: If you're designing a file system where different types of files need to be managed, such as documents, images, audio files, and directories, the Abstract Document pattern can help provide a consistent way to access attributes like file size, creation date, etc., while allowing for specific attributes like image resolution or audio duration.
- E-commerce Systems: An e-commerce platform might have different product types such as physical products, digital downloads, and subscriptions. Each type could share common attributes like name, price, and description, while having unique attributes like shipping weight for physical products or download link for digital products.
- Medical Records Systems: In healthcare, patient records might include various types of data such as demographics, medical history, test results, and prescriptions. The Abstract Document pattern can help manage shared attributes like patient ID and date of birth, while accommodating specialized attributes like test results or prescribed medications.
- Configuration Management: When dealing with configuration settings for software applications, there can be different types of configuration elements, each with its own set of attributes. The Abstract Document pattern can be used to manage these configuration elements while ensuring a consistent way to access and manipulate their attributes.
- Educational Platforms: Educational systems might have various types of learning materials such as text-based content, videos, quizzes, and assignments. Common attributes like title, author, and publication date can be shared, while unique attributes like video duration or assignment due dates can be specific to each type.
- Project Management Tools: In project management applications, you could have different types of tasks like to-do items, milestones, and issues. The Abstract Document pattern could be used to handle general attributes like task name and assignee, while allowing for specific attributes like milestone date or issue priority.
- Documents have diverse and evolving attribute structures.
- Dynamically adding new properties is a common requirement.
- Decoupling data access from specific formats is crucial.
- Maintainability and flexibility are critical for the codebase.

### Trade-offs

- Flexibility: Accommodates varied document structures and properties.
- Extensibility: Dynamically add new attributes without breaking existing code.
- Maintainability: Promotes clean and adaptable code due to separation of concerns.
- Reusability: Typed views enable code reuse for accessing specific attribute types.
- Complexity: Requires defining interfaces and views, adding implementation overhead.
- Performance: Might introduce slight performance overhead compared to direct data access.

Keywords: Abstraction, Decoupling, Dynamic typing, Encapsulation, Extensibility, Polymorphism
