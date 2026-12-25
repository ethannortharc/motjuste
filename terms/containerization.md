---
id: mj-v893t6t3
slug: containerization
name:
  zh: 容器化
  en: Containerization
type: protocol
domains:
  - infrastructure/cloud-native
definition:
  zh: 把应用和它依赖的东西一起打包成镜像，换个地方也能照样运行
  en: Packaging an application together with its libraries and dependencies into one lightweight, portable image that runs the same anywhere.
checklist:
  - id: p1
    zh: 应用代码与依赖一起打包
    en: Application code and its dependencies are packaged together
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 产物是单个轻量的容器镜像
    en: Output is a single lightweight container image
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 依赖写在可纳入版本控制的文件里
    en: Dependencies are listed in a version-controlled file
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 构建过程可以自动化
    en: The build process can be automated
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: container
    boundary:
      zh: 容器是镜像运行起来后的进程，容器化是制作镜像的过程
      en: A container is the running process from an image; containerization is the act of building the image
    src: ai-draft-claude-sonnet-5-5
  - term: virtualization
    boundary:
      zh: 虚拟化模拟整台机器并需要 hypervisor，而容器化共享宿主系统，镜像更轻
      en: Virtualization emulates whole machines with a hypervisor, while containerization shares the host OS and is lighter
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 打包成 Docker 镜像
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 应用装进容器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Docker 化
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 写 Dockerfile 打包
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: package app into docker image
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: dockerize an app
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Containerize the application: package the code and all its dependencies into a single lightweight container image, defined by a version-controlled file and built by an automated process.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 将应用容器化（Containerization）：把代码和全部依赖打包成单个轻量的容器镜像，由可版本控制的文件定义，并通过自动化流程构建。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:containerization
---

Containerization is the process of packaging of application code including libraries and dependencies required to run the code into a single lightweight executable—called container image.

### Problem it addresses

Before containers became prevalent, organizations relied on virtual machines (VMs) to orchestrate multiple applications on a single bare-metal machine. VMs are significantly larger than containers and require a hypervisor to run. Due to the storage, backup, and transfer of these larger VM templates, creating the VM templates is also slow. Additionally, VMs can suffer from configuration drift which violates the principle of immutability.

### How it helps

Container images are lightweight (unlike traditional VMs) and the containerization process requires a file with a list of dependencies. This file can be version controlled and the build process automated, allowing an organization to focus on other priorities while the automated processes take care of the build. A container image is stored by a unique identifier that is tied to its exact content and configuration. As containers are scheduled and rescheduled, they are always reset to their initial state which eliminates configuration drift.
