---
id: mj-7ktj73s7
slug: container
name:
  zh: 容器
  en: Containers
type: protocol
domains:
  - infrastructure/cloud-native
definition:
  zh: 由操作系统隔离运行的进程，有自己的文件系统视图和资源上限
  en: A running process that the operating system isolates, with its own view of the filesystem and limits on resources.
checklist:
  - id: p1
    zh: 是有资源和能力限制的运行进程
    en: A running process with resource and capability limits
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 可用文件来自打包好的容器镜像
    en: Files come from a packaged container image
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 共享宿主操作系统，而不是各自带一个系统
    en: Shares the host operating system rather than running its own
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 与其他容器并行运行，通常彼此隔离
    en: Runs beside other containers, usually isolated from each other
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: containerization
    boundary:
      zh: 容器化是打包成镜像的过程，容器是运行起来的进程
      en: Containerization is the packaging process; a container is the running process
    src: ai-draft-claude-sonnet-5-5
  - term: pod
    boundary:
      zh: Pod 是 Kubernetes 中可部署的最小单元，可包含一个或多个容器
      en: A pod is Kubernetes' smallest deployable unit, which wraps one or more containers
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Docker 那种东西
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 轻量隔离进程
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 应用打包运行环境
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 小型虚拟机
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: isolated app process
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: docker thing
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Run the application in a container: an isolated process with resource limits, started from a container image and sharing the host operating system.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 在容器（Container）中运行应用：它是有资源限制的隔离进程，由容器镜像启动，并共享宿主操作系统。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-opus-5-5
upstream_key: cncf-glossary:container
---

A container is a running process with resource and capability constraints managed by a computer’s operating system. The files available to the container process are packaged as a container image. Containers run adjacent to each other on the same machine, but typically the operating system prevents the separate container processes from interacting with each other.

### Problem it addresses

Before containers were available, separate machines were necessary to run applications. Each machine would require its own operating system, which takes CPU, memory, and disk space, all for an individual application to function. Additionally, the maintenance, upgrade, and startup of an operating system is another significant source of toil.

### How it helps

Containers share the same operating system and its machine resources, spreading the operating system’s resource overhead and creating efficient use of the physical machine. This capability is only possible because containers are typically limited from being able to interact with each other. This allows many more applications to be run on the same physical machine.

There are limitations, however. Since containers share the same operating system, processes can be considered less secure than alternatives. Containers also require limits on the shared resources. To guarantee resources, administrators must constrain and limit memory and CPU usage so that other applications do not perform poorly.
