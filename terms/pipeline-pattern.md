---
id: mj-8m37xjaj
slug: pipeline-pattern
name:
  zh: 管道模式（Pipeline）
  en: Pipeline pattern
type: code-pattern
domains:
  - engineering/patterns/behavioral
  - engineering/patterns/cloud
definition:
  zh: 数据依次经过多个独立阶段处理的流水线结构
  en: Passes data through a series of independent processing stages, each feeding its output to the next.
checklist:
  - id: p1
    zh: 处理过程被拆成一串独立的阶段
    en: Processing is split into a sequence of discrete stages
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每个阶段的中间结果传给下一阶段
    en: Each stage's partial result is passed to the next stage
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每个阶段是独立组件，可替换或调整顺序
    en: Each stage is an independent component that can be replaced or reordered
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 阶段可在其他管道复用，新增阶段无需改动已有阶段
    en: Stages can be reused in other pipelines and added without modifying existing ones
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: chain-of-responsibility-pattern
    boundary:
      zh: 责任链是找到一个能处理请求的处理者即可停止，管道则让数据流经每个阶段
      en: Chain of Responsibility pattern passes a request until one handler deals with it; a pipeline sends data through every stage
    src: ai-draft-claude-sonnet-5-5
  - term: collection-pipeline-pattern
    boundary:
      zh: 集合管道专指对集合用链式操作（如 map、filter）处理，管道模式是更通用的阶段式结构
      en: Collection Pipeline pattern specifically chains operations over a collection; Pipeline pattern is the more general staged structure
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Chain of Operations
    lang: en
    src: java-design-patterns
  - text: Processing Pipeline
    lang: en
    src: java-design-patterns
  - text: Pipes and Filters
    lang: en
    src: azure-architecture-center
  - text: 流水线模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 数据处理流水线
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 一步步传下去的处理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 装配线模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: assembly line of stages
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: chain of processing steps
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Pipeline
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Use the Pipeline pattern: split processing into independent stages, passing each stage''s output to the next. Keep stages decoupled so they can be replaced, reordered, reused, or added without modifying others.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用管道模式（Pipeline）：把处理拆成相互独立的阶段，每个阶段的输出传给下一阶段。保持阶段解耦，便于替换、调整顺序、复用或新增而不改动其他阶段。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - chain-of-responsibility-pattern
    - decorator-pattern
    - composite-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:pipeline
---

The Pipeline design pattern is engineered to facilitate data processing across discrete stages, enhancing modular development and operational efficiency.

### In plain words

Pipeline pattern is an assembly line where partial results are passed from one stage to another.

### When to use

- When you need to process data in a sequence of stages.
- When each stage of processing is independent and can be easily replaced or reordered.
- When you want to improve the scalability and maintainability of data processing code.

### Trade-offs

- Decoupling: Each stage of the pipeline is a separate component, making the system more modular and easier to maintain.
- Reusability: Individual stages can be reused in different pipelines.
- Extensibility: New stages can be added without modifying existing ones.
- Scalability: Pipelines can be parallelized by running different stages on different processors or threads.
- Complexity: Managing the flow of data through multiple stages can introduce complexity.
- Performance Overhead: Each stage introduces some performance overhead due to context switching and data transfer between stages.
- Debugging Difficulty: Debugging pipelines can be more challenging since the data flows through multiple components.

Keywords: API design, Data processing, Decoupling, Extensibility, Functional decomposition, Scalability

---

*From [Azure Architecture Center: Cloud design patterns](https://learn.microsoft.com/azure/architecture/patterns/) (CC-BY-4.0)*

### Context and problem

You have a pipeline of sequential tasks that you need to process. A straightforward but inflexible approach to implement this application is to perform this processing in a monolithic module. However, this approach is likely to reduce the opportunities for refactoring the code, optimizing it, or reusing it if parts of the same processing are required elsewhere in the application.

### Solution

Break down the processing required for each stream into a set of separate components (or filters), each performing a single task. Composite tasks should use multiple filters rather than one. The filters are composed into pipelines by connecting the filters with pipes. Filters are independent, self-contained, and typically stateless. Filters receive messages from an inbound pipe and publish messages to a different outbound pipe. Filters can transform the message or test it against one or more criteria to include conditional logic. Pipes don't perform routing or any other logic. They only connect filters, passing the output message from one filter as the input to the next.

### When to use

- The processing required by an application can easily be broken down into a set of independent steps.
- The processing steps performed by an application have different scalability requirements.
- You require the flexibility to allow reordering of the processing steps the application performs, or to allow the capability to add and remove steps.
- The system can benefit from distributing the processing for steps across different servers.
- You need a reliable solution that minimizes the effects of failure in a step while data is being processed.

### When not to use

- The application follows a request-response pattern.
- The task processing must be completed as part of an initial request, as in a request/response scenario.
- The processing steps performed by an application aren't independent, or they have to be performed together as part of a single transaction.
- The amount of context or state information a step requires makes this approach inefficient. You might be able to persist state information to a database, but don't use this strategy if the extra load on the database causes excessive contention.

### Issues and considerations

- Monolithic nature. This pattern is usually implemented as a monolithic pipeline, so for any change, the entire filter chain should be tested end to end. Also, fault-tolerance for the whole process needs to be considered; if a filter or pipe fails, the whole pipeline is likely to fail.
- Complexity. The increased flexibility that this pattern provides can also introduce complexity, especially if the filters in a pipeline are distributed across different servers.
- Reliability. Use an infrastructure that ensures that data flowing between filters in a pipe aren't lost.
- Idempotency. If a filter in a pipeline fails after receiving a message and the work is rescheduled to another instance of the filter, part of the work might already be complete. If the work updates some aspect of the global state (like information stored in a database), a single update could be repeated. A similar issue might occur if a filter fails after it posts its results to the next filter, but before it indicates that it completed its work successfully. In these cases, another instance of the filter could repeat this work, causing the same results to be posted twice. This scenario could result in subsequent filters in the pipeline processing the same data twice. Therefore, filters in a pipeline should be designed to be idempotent. For more information, see Idempotency Patterns on Jonathan Oliver's blog.
- Repeated messages. If a filter in a pipeline fails after it posts a message to the next stage of the pipeline, another instance of the filter might be run, and it would post a copy of the same message to the pipeline. This scenario could cause two instances of the same message to be passed to the next filter. To avoid this problem, the pipeline should detect and eliminate duplicate messages.
- Context and state. In a pipeline, each filter essentially runs in isolation and shouldn't make any assumptions about how it was invoked. Therefore, each filter should be provided with sufficient context to perform its work. This context could include a significant amount of state information. If filters use external state, such as data in a database or external storage, then you must consider the impact on performance. Every filter has to load, operate, and persist that state, which adds overhead over solutions that load the external state a single time.
