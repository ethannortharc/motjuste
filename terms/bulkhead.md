---
id: mj-7enxbwrw
slug: bulkhead
name:
  zh: 舱壁模式
  en: Bulkhead Pattern
type: methodology
domains:
  - engineering/architecture
  - engineering/patterns/resilience
  - engineering/patterns/cloud
definition:
  zh: 把线程、连接等资源分成互相隔离的独立份额
  en: Partition the resources of a service, typically its threads and connections, into isolated compartments so that a failure or an overload in one downstream dependency cannot consume the resources needed by the others.
checklist:
  - id: p1
    zh: 划分的是资源而非调用：每个依赖、租户或工作负载各有一份独立的有限资源（线程、连接、内存、进程、实例）
    en: 'Partition the resource, not the call: each dependency, tenant or workload has its own share of threads, connections, memory, processes or instances'
  - id: p2
    zh: 名字即设计：源自船体的分舱，一个舱进水不会让整艘船沉没
    en: 'The Name Is the Design: From a ship''s hull.'
  - id: p3
    zh: 与熔断器的界线：熔断器是停止调用持续失败的依赖，舱壁是限制其可占用的资源份额
    en: 'The Line Against Circuit Breaker: A circuit breaker *stops calling* a dependency that keeps failing.'
  - id: p4
    zh: 两种实现形式：线程池舱壁让每个依赖有独立执行器，下游卡住只堵住自己的池（经典 Hystrix 形式）
    en: 'Two Implementation Forms: A *thread-pool bulkhead* gives each dependency its own executor, so a hanging downstream call blocks only that pool -- the classic Hystrix form.'
  - id: p5
    zh: 同一思路用于基础设施层：按租户或重要等级划分独立的 pod、集群、账号或区域
    en: 'The Same Idea at Infrastructure Scale: Separate pods, clusters, accounts or regions per tenant or criticality tier.'
  - id: p6
    zh: 超时是前提：舱壁只限制同时卡住的调用数量，因此需要配合超时
    en: 'Timeouts Are a Precondition: A bulkhead bounds how many calls can be stuck at once.'
confusables:
  - term: circuit-breaker
    boundary:
      zh: 熔断器在依赖持续失败时停止调用它，而舱壁是限制各依赖可占用的资源份额
      en: A circuit breaker stops calling a dependency that keeps failing, while a bulkhead caps how much of a resource each dependency can use.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: resource isolation
    lang: en
    src: semantic-anchors
  - text: compartmentalisation
    lang: en
    src: semantic-anchors
  - text: pool isolation
    lang: en
    src: semantic-anchors
  - text: cell-based architecture
    lang: en
    src: semantic-anchors
  - text: Compartmentalization
    lang: en
    src: java-design-patterns
  - text: 资源隔离
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 隔离舱
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 线程池隔离
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 故障隔离分区
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 船舱隔板模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: resource isolation pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: isolate failures into separate pools
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: ship compartment pattern
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Bulkhead pattern: give each downstream dependency, tenant or workload its own isolated pool of threads or connections with a fixed cap. A slow or failing dependency must only exhaust its own pool, and calls should also have timeouts.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用舱壁模式（Bulkhead）：为每个下游依赖、租户或工作负载分配独立且有上限的线程或连接池。某个依赖变慢或故障时只耗尽自己的池，并为调用设置超时。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - circuit-breaker
    - site-reliability-engineering
    - fallacies-of-distributed-computing
    - residuality-theory
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: java-design-patterns
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:bulkhead
---

### Core concepts

- **Partition the Resource, Not the Call:** A bulkhead gives each dependency, tenant or workload its own slice of a finite resource -- threads, connections, memory, processes, instances -- so that one slow or failing consumer can only exhaust its own slice. Microsoft's Azure Architecture Center states the goal in one line: "Isolate the elements of an application into pools so that if one element fails, the others continue to function."
- **The Name Is the Design:** From the sectioned partitions of a ship's hull. When the hull is damaged, only one section fills with water. The ship still takes damage. It does not sink.
- **The Line Against Circuit Breaker:** A circuit breaker *stops calling* a dependency that keeps failing. A bulkhead *caps how much of the system* any one dependency can consume, whether it fails or merely gets slow. They answer different failure modes and are normally combined -- Azure lists the combination explicitly: "consider combining bulkheads with retry, circuit breaker, and throttling patterns."
- **Two Implementation Forms:** A *thread-pool bulkhead* gives each dependency its own executor, so a hanging downstream call blocks only that pool -- the classic Hystrix form. A *semaphore bulkhead* caps concurrent calls on the caller's own thread, with no extra pool. Resilience4j documents the trade: its semaphore version works across many threading and I/O models but keeps no shadow thread pool, so sizing the thread pools to match the bulkhead is up to the client.
- **The Same Idea at Infrastructure Scale:** Separate pods, clusters, accounts or regions per tenant or criticality tier. Azure treats this as the same pattern under a second name: the approach is "also known as a _cell-based architecture_."
- **Timeouts Are a Precondition:** A bulkhead bounds how many calls can be stuck at once. Without a timeout, "stuck" means forever, and the partition fills up and stays full. The bulkhead then contains the damage instead of preventing it.

### When to use

- Designing a service that fans out to dependencies with different latency profiles -- a slow third-party payment API next to a fast internal catalogue
- Separating critical from best-effort consumers of the same service, so a batch job cannot starve interactive traffic
- Multi-tenant systems, where the question is which blast radius a single noisy tenant gets
- Reviewing an incident in which one dependency took the whole process down: the missing control is usually a bulkhead, not a retry
- Together with circuit breakers and timeouts, as the stability-pattern set rather than one pattern alone

### Common misreadings

- ✗ "A bulkhead and a circuit breaker do the same job" -- one limits concurrency, the other limits repeated failures; a system with only a breaker still dies of a slow dependency that never fails outright
- ✗ "A bulkhead prevents the failure" -- it bounds the blast radius; the partitioned workload still degrades
- ✗ "Finer partitioning is always safer" -- Azure asks you to "determine the level of granularity for the bulkheads" and to weigh "the overhead in terms of cost, performance, and manageability"
- ✗ "Netflix invented it" -- Netflix popularised it through Hystrix and then moved away from that form; the pattern is Nygard's
- ✓ "A bulkhead is a cap on how much of my system one dependency may consume" -- accurate, and it explains why the hard part is choosing the number

### Criticism and later changes

- *Static partitioning buys isolation with wasted capacity, and Microsoft prints the condition under which that trade fails.* The Azure Architecture Center lists when not to use the pattern: "Less efficient use of resources might not be acceptable in the project" and "The added complexity isn't necessary." Reserved capacity that sits idle in one partition while another queues is the cost of the guarantee. Microsoft, "Bulkhead Pattern", Azure Architecture Center (page updated 19 September 2026).
- *The static number is the real objection, and it comes from the organisation that popularised the pattern.* Netflix's own concurrency-limits project exists because fixed limits have to be guessed and then go stale: "in large distributed systems that auto-scale this value quickly goes out of date and the service falls over by becoming non-responsive." Netflix, _concurrency-limits_ README. Netflix's stated reason for retiring Hystrix is the same shift, toward "more adaptive implementations".
- *The thread-pool form lost its default status on cost grounds.* Resilience4j, the successor Netflix names, makes the semaphore the plain case and drops Hystrix's "shadow" thread pool, pushing pool sizing back to the caller. The extra threads, context switches and memory of a pool per dependency were a price the follow-on library chose not to pay by default. Resilience4j, Bulkhead documentation.
- *A named pattern in the book, verified in the second edition.* The Pragmatic Bookshelf table of contents for _Release It!_ Second Edition (2018) lists the Stability Patterns as "Timeouts, Circuit Breaker, Bulkheads, Steady State, Fail Fast". _Release It!_ Second Edition, Pragmatic Bookshelf. The publisher page covers the second edition only; the first edition (2007) is where the stability patterns first appeared.
- *Hystrix is done; Resilience4j is the named successor.* The Netflix README states: "Hystrix is no longer in active development, and is currently in maintenance mode", with no further issue review, merges or releases, and points new projects at Resilience4j while existing ones stay on 1.5.18. Netflix/Hystrix. Polly covers .NET.

Keywords: Bulkhead, bulkhead pattern, resource isolation, thread pool isolation, semaphore bulkhead, blast radius, failure containment, cell-based architecture, resource exhaustion, stability pattern, Hystrix, Resilience4j

---

*From [Java Design Patterns](https://github.com/iluwatar/java-design-patterns) (MIT)*

Partition the resources of a service, typically its threads and connections, into isolated compartments so that a failure or an overload in one downstream dependency cannot consume the resources needed by the others. The compartment that is full rejects new calls immediately instead of letting them pile up.

### In plain words

Give every downstream dependency its own bounded pool of threads, so one misbehaving dependency can only exhaust its own pool.

### When to use

- A service calls several downstream dependencies and a slowdown in one of them must not degrade the others.
- Requests have different importance and the critical ones need guaranteed capacity.
- Threads, connections, or memory are shared and an overloaded consumer could starve the rest of the application.
- You prefer rejecting excess load quickly over queueing it indefinitely and timing out later.

### Trade-offs

- Contains failures: an overloaded dependency can only exhaust its own compartment.
- Fails fast: callers learn immediately that a compartment is full and can degrade gracefully.
- Predictable capacity: every dependency has a known, bounded share of the resources.
- Easy to observe: active, queued, and rejected calls per compartment are natural metrics.
- Resources sit idle in one compartment while another is saturated, so overall utilisation can drop.
- Every compartment needs sizing and tuning, which adds configuration and operational overhead.
- Thread pool bulkheads add a thread hop and a small latency cost for every call.
- Rejected calls still need a strategy, such as a fallback or a retry, to give the user a sensible result.

Keywords: Concurrency, Fault tolerance, Isolation, Microservices, Resource management

---

*From [Azure Architecture Center: Cloud design patterns](https://learn.microsoft.com/azure/architecture/patterns/) (CC-BY-4.0)*

### Context and problem

A cloud-based application might include multiple services, and each service has one or more consumers. Excessive load or failure in a service affects all consumers of the service.

### Solution

Partition service instances into different groups based on consumer load and availability requirements. This design helps isolate failures. You can sustain service functionality for some consumers, even during a failure.

### When to use

- You want to isolate resources for specific dependencies so that a disruption in one service doesn't affect the entire application.
- You want to isolate critical consumers from standard consumers.
- You need to protect the application from cascading failures.

### When not to use

- Less efficient use of resources might not be acceptable in the project.
- The added complexity isn't necessary.

### Issues and considerations

- Define partitions around the business and technical requirements of the application.
- If you use tactical domain-driven design to design microservices, partition boundaries should align with the bounded contexts.
- When you partition services or consumers into bulkheads, consider the level of isolation offered by the technology and the overhead in terms of cost, performance, and manageability.
- To provide more sophisticated fault handling, consider combining bulkheads with retry, circuit breaker, and throttling patterns.
- When you partition consumers into bulkheads, consider using processes, thread pools, and semaphores. Projects like resilience4j and Polly offer a framework for creating consumer bulkheads.
- When you partition services into bulkheads, consider deploying them into separate virtual machines, containers, or processes. Containers offer a good balance of resource isolation with fairly low overhead.
