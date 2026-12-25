---
id: mj-63x3as49
slug: sidecar-pattern
name:
  zh: Sidecar 模式（边车模式）
  en: Sidecar pattern
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 把辅助功能放进独立进程或容器，与主应用并排部署
  en: Deploy application components into a process or container separate from the main application to provide isolation and encapsulation.
checklist:
  - id: p1
    zh: 监控、日志、配置、网络等外围任务运行在独立的进程或容器中
    en: Peripheral tasks like monitoring, logging, configuration or networking run in a separate process or container
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 与主应用并排部署在同一主机上
    en: It is deployed alongside the primary application, on the same host
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 与主应用共享生命周期，但可独立更新
    en: It shares the main application's lifecycle but can be updated independently
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 无论应用使用何种语言或框架，都提供一致的接口
    en: It offers a consistent interface regardless of the application's language or framework
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: sidecar-container
    boundary:
      zh: Sidecar 容器是该模式在容器中的具体实现，不涵盖独立进程的做法
      en: Sidecar Container is the container-based implementation of this pattern, not covering the separate-process variant
    src: ai-draft-claude-sonnet-5-5
  - term: service-mesh
    boundary:
      zh: 服务网格是管理服务间通信的基础设施层，常借助 Sidecar 模式实现，但范围更大
      en: Service Mesh is an infrastructure layer for service-to-service communication, often built using sidecars but broader in scope
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 边车模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 旁挂组件模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 辅助进程并排部署
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 挂载在应用旁的小服务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: helper process next to main app
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Sidecar
    lang: en
    src: azure-architecture-center
snippets:
  - text: 'Apply the Sidecar pattern: deploy monitoring, logging, configuration or networking as a separate process or container alongside the main application, sharing its lifecycle but updatable independently.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用 Sidecar 模式（Sidecar pattern）：把监控、日志、配置或网络等功能部署为与主应用并排的独立进程或容器，共享其生命周期，但可单独更新。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: azure-architecture-center:sidecar
---

### Context and problem

Applications and services often require related functionality, like monitoring, logging, configuration, and networking services. You can implement these peripheral tasks as separate components or services.

### Solution

Deploy a cohesive set of tasks alongside the primary application in a separate process or container. This approach provides a consistent interface for platform services across languages.

### When to use

- Your primary application uses diverse languages and frameworks. Sidecars provide a consistent interface that different applications can use regardless of their language or framework.
- A separate team or external partner owns a component.
- You must deploy a component or feature on the same host as the application.
- You need a service that shares the overall life cycle of your main application but that you can update independently.
- You need fine-grained control over resource limits for a specific resource or component. For example, you can deploy a component as a sidecar to restrict and manage its memory usage independently of the main application.

### When not to use

- You need to optimize interprocess communication. Sidecars add overhead, especially latency, which makes them unsuitable for applications with frequent communication between components.
- Your application is small. The resource cost of deploying a sidecar for each instance might outweigh the isolation benefits.
- You need to scale the component independently. If you must scale the component differently from the main application, deploy it as a separate service instead.
- Your platform provides equivalent functionality. If your application platform already provides the needed capabilities natively, sidecars add unnecessary complexity.
- Your service mesh provides a sidecar-less data plane that meets your requirements. A sidecar-less data plane avoids the resource overhead of a proxy for each instance.

### Issues and considerations

- Consider the deployment and packaging format to deploy services, processes, or containers. Containers work well for the Sidecar pattern.
- Consider how your platform manages the sidecar's life cycle relative to the main application. Kubernetes provides native sidecar containers, which guarantee that the sidecar starts before the main application container and terminates after it. This behavior removes the need for custom startup-ordering logic and avoids shutdown races in which the sidecar exits while the application still depends on it. For more information, see Native sidecar mode for the Istio-based service mesh add-on for AKS.
- When you design a sidecar service, carefully choose the interprocess communication mechanism. Use language-agnostic or framework-agnostic technologies unless performance requirements make that approach impractical.
- Before you add functionality to a sidecar, evaluate whether it works better as a separate service or a traditional daemon.
- Consider whether to implement the functionality as a library or through a traditional extension mechanism. Language-specific libraries provide deeper integration and less network overhead.
