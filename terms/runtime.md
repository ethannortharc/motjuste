---
id: mj-325x1q6a
slug: runtime
name:
  zh: 运行时
  en: Runtime
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 负责执行程序、屏蔽底层系统差异的软件层
  en: The software layer that executes a program and hides differences in the underlying system, supplying services such as memory management.
checklist:
  - id: p1
    zh: 把程序指令转换为操作系统动作来执行
    en: Executes a program by translating its commands into OS actions
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 向应用屏蔽底层操作系统细节
    en: Abstracts the underlying operating system from the application
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 在云原生中通常指遵循 OCI 规范的容器运行时
    en: In cloud native, refers to a container runtime following the OCI specification
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 管理容器生命周期，包括镜像的定义与获取
    en: Handles container lifecycle, including how images are specified and retrieved
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 被 Kubernetes 等编排器所使用
    en: Is used by orchestrators such as Kubernetes
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 容器运行时
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 程序运行环境
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 跑容器的底层组件
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 执行环境
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: container runtime
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: program execution environment
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a container runtime (Runtime) that implements the OCI specification: it pulls images, manages the container lifecycle and abstracts the host OS, so orchestrators like Kubernetes can run workloads consistently.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用遵循 OCI 规范的容器运行时（Runtime）：负责拉取镜像、管理容器生命周期并屏蔽宿主操作系统差异，让 Kubernetes 等编排器能一致地运行工作负载。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: methodology/dev-explainer-execution
    prompt: 'Write a short explainer (about 200 words) for a developer new to Kubernetes about how their packaged application actually gets executed on the cluster. Topic: {{term}}. Reply with the explainer only.'
    output: text
    zh: 给刚接触 Kubernetes 的开发者写一段约 200 词的说明，讲他们打包的应用在集群上是怎么被执行的，主题：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:runtime
---

A runtime, in general, executes a piece of software. It is an abstraction of the underlying operating system that translates the program's commands into respective actions for the operating system.

In the context of cloud native, _runtime_ generally refers to container runtime. A container runtime specifically implements the Open Container Initiative specification to ensure consistent handling around different container orchestration technologies.

### Problem it addresses

Without the abstraction of a container runtime, the application would have to deal with all the mechanics of each operating system, increasing the complexity of running the app.

### How it helps

Container runtimes are a necessary component of container orchestrators such as Kubernetes. They handle the container lifecycle, which does mainly three things. First, it defines how container images are specified and how the runtime can retrieve them. Second, they handle how these images are unpacked, layered, mounted, and executed. Furthermore, runtimes manage hardware resources taking care of all these operating system-level actions. These include resource allocation and isolation. Over time, different container runtime products evolved, leading to the OCI Specification, which became the standard for container runtimes.

Introducing this standard allows end users to combine any OCI-compliant runtime with any OCI-compliant container orchestrator (like Kubernetes).
