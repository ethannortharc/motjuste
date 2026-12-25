---
id: mj-vy88v708
slug: function-as-a-service
name:
  zh: FaaS（函数即服务）
  en: Function as a Service (FaaS)
type: protocol
domains:
  - infrastructure/cloud-native
definition:
  zh: 按事件触发运行单个函数、用完即停的云服务
  en: A cloud service that runs individual functions in response to events, scaling automatically and charging only while they run.
checklist:
  - id: p1
    zh: 部署的是单个函数，由特定事件触发
    en: Individual functions are deployed and triggered by specific events
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 函数实例存活时间短，执行后即关闭
    en: Function instances are short-lived and shut down after execution
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 自动扩缩容，每个请求启动一个实例
    en: Scales automatically, with an instance started per request
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 函数是无状态的
    en: Functions are stateless
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 按用量计费，函数闲置时不产生费用
    en: Pay-as-you-go billing with no cost while functions are idle
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: cloud-computing
    boundary:
      zh: 云计算是提供算力、存储、网络的整体模式，FaaS 只是其中一种按函数运行的模型
      en: Cloud computing is the broad model of renting compute, storage, and network; FaaS is one function-level model within it
    src: ai-draft-claude-sonnet-5-5
  - term: service
    boundary:
      zh: 服务是泛指的长期运行的功能单元，FaaS 的函数只在事件触发时短暂运行
      en: A service is a generic, typically long-running unit of functionality; FaaS functions run only briefly when triggered
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 云函数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 无服务器函数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按调用付费的函数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Serverless 函数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: serverless functions
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: run code on events without servers
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: pay per function call
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Implement this as Function as a Service (FaaS): small stateless functions triggered by events, started per request and shut down after execution. Rely on automatic scaling and pay-per-use billing, with no cost when idle.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 以函数即服务（FaaS）方式实现：由事件触发的小型无状态函数，每个请求启动实例，执行后关闭。依靠自动扩缩容和按用量计费，闲置时不产生费用。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:function-as-a-service
---

Function as a Service (FaaS) is a cloud computing model that provides a platform for executing event-triggered functions, allowing for automatic scaling without manual intervention. At its essence, FaaS enables the deployment of individual functions that are activated by specific events, operate on a short-term basis, and then shut down, ensuring resources are not wasted. This model supports an autoscaling feature, enabling a function instance to be initiated per request and terminated post-execution, emphasizing its stateless nature. Consequently, FaaS platforms can implement a true pay-as-you-go billing approach, eliminating costs when functions are dormant, distinguishing it from other models like Platform as a Service (PaaS), which require continuous resource availability.

### Problem it addresses

Traditionally, businesses have relied on maintaining on-premises data centers, necessitating substantial investment in hardware, software, and personnel. This setup demands resources to be scaled to peak demand, resulting in underutilized assets during downtime. Moreover, rapid business growth can overwhelm IT capabilities, leading to operational inefficiencies. In contrast, Infrastructure-as-a-Service (IaaS) models, while offering cloud-based solutions, still place the onus of scaling resources on the user, requiring payment for continuous server availability irrespective of actual usage.

### How it helps

FaaS gives developers an abstraction for running web applications in response to events, eliminating the need to manage server infrastructure. For example, an action such as uploading a file could trigger custom code that transcodes the file into various formats. The FaaS infrastructure automatically adjusts resources to match demand, freeing developers from the complexities of coding for scalability. Charges apply solely for the duration of computation, ensuring no costs accrue when functions are inactive.

For more information, refer to the Serverless glossary entry. Although "serverless" and "FaaS" are often used as interchangeable terms, they embody distinct concepts.
