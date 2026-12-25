---
id: mj-bkjjdmnq
slug: sidecar-container
name:
  zh: Sidecar 容器（边车容器）
  en: Sidecar Container
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 与主应用容器并行运行、共享生命周期的辅助容器
  en: A helper container deployed alongside a main application container, extending it with supporting features.
checklist:
  - id: p1
    zh: 有第二个容器与主应用容器并排运行
    en: A second container runs side by side with the main application container
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 与主应用共享生命周期
    en: It shares its lifecycle with the primary application
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 负责日志、监控、追踪、安全或网络等辅助功能
    en: It handles supporting concerns such as logging, monitoring, tracing, security or networking
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 这些功能不写在应用代码里，实现关注点分离
    en: Those concerns are kept out of the application code, separating concerns
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: sidecar-pattern
    boundary:
      zh: Sidecar 模式是通用设计模式，可以是独立进程或容器；Sidecar 模式容器只是它的容器实现
      en: Sidecar pattern is the general pattern, usable with a separate process or container; the sidecar container is one implementation of it
    src: ai-draft-claude-sonnet-5-5
  - term: pod
    boundary:
      zh: Pod 是 Kubernetes 最小部署单元，可容纳主容器和边车容器，本身不是辅助容器
      en: A Pod is the Kubernetes deployable unit that can hold the main and sidecar containers; it is not itself a helper container
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 边车容器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 辅助容器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 旁路容器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 日志收集小容器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: helper container next to main container
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: logging companion container
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a sidecar container: run a second container alongside the main application container, sharing its lifecycle, to handle logging, monitoring, tracing, security or networking outside the application code.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 Sidecar 容器（Sidecar Container）：在主应用容器旁并行运行第二个容器，共享其生命周期，把日志、监控、追踪、安全或网络等功能从应用代码中分离出来。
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
upstream_key: cncf-glossary:sidecar-container
---

The Sidecar Container is an implementation of the sidecar pattern. An application deployed on a second container will run side by side and share its lifecycle with a primary application running on a main container.

### Problem it addresses

There are cross-platform situations where it is convenient to group containers and their lifecycle to deal with scenarios like logging, monitoring, tracing, but also security, and networking. Before this approach, logging would typically be implemented in the application code inside the container. This can lead to different ways to implement the logic, depending on the developer or application, normally resulting in more complex systems to maintain and govern. For example, updating the logging logic might impact the application in runtime, hence increasing operational risk.

### How it helps

It enforces the principle of separation of concerns and provides extending functionality without changing the main application's code, by using a separated process running on a secondary container.

The sidecar container will share the same resources, including storage and networking, as the main container. While doing this, it frees the main container to be focused on functional tasks or exposing business capabilities.

For example, when multiple microservices have their sidecar containers acting as logging agents reading from the same directory, the main application is writing its logs to.
