---
id: mj-sz1hjz8k
slug: operator
name:
  zh: Kubernetes Operator（运维操作器）
  en: Kubernetes Operator
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 在集群内运行、自动管理复杂应用的扩展程序
  en: A program running inside a container cluster that encodes operational knowledge to install and manage a complex application automatically.
checklist:
  - id: p1
    zh: 作为程序在Kubernetes集群内运行
    en: Runs as a program inside the Kubernetes cluster
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 不修改核心代码即可扩展Kubernetes
    en: Extends Kubernetes without modifying its core code
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 自动安装和管理复杂（通常有状态的）应用
    en: Automates installation and management of a complex, often stateful application
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 封装应用特有的运维知识，如扩缩容、升级和故障处理
    en: Encodes application-specific operational knowledge such as scaling, updates and failure handling
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: gitops
    boundary:
      zh: GitOps 以 Git 中的声明为准同步部署，不封装特定应用的运维逻辑
      en: GitOps syncs deployments from declarations in Git and does not encode application-specific operational logic
    src: ai-draft-claude-sonnet-5-5
  - term: kubernetes
    boundary:
      zh: Kubernetes 是容器编排平台本身，Operator 是运行在其上的扩展
      en: Kubernetes is the orchestration platform itself; an Operator is an extension running on top of it
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 自动运维程序
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: K8s运维机器人
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 自动管数据库的组件
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 集群里的管理员程序
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: k8s automation controller
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: program that manages databases in kubernetes
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Implement a Kubernetes Operator that runs inside the cluster, extends Kubernetes without changing its core code, and automates installing, scaling, updating and recovering the application.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 实现一个 Kubernetes Operator（运维操作器），在集群内运行，不修改核心代码即可扩展 Kubernetes，并自动完成应用的安装、扩缩容、升级和故障恢复。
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
upstream_key: cncf-glossary:operator
---

A Kubernetes Operator is a helper program that runs inside a Kubernetes cluster and extends its capabilities without modifying the core code, enabling the automated installation and management of complex applications and resources.

### Problem it addresses

When we want to run a complex stateful application like a database cluster for instance, we need to take care of a lot of operational tasks in order to keep it up and running. This is especially true for properties like the high availability and the zero downtime. How does the cluster behave in case of an update or failure? How can we securely scale it up or down? These are things that are very specific to the type of technology, because not every database cluster for instance behaves the same way in case of scaling or failure. That is why Kubernetes cannot provide a general handling of these scenarios. Also, this knowledge is usually known and executed by a human administrator or also called operator. But in the highly automated cloud native world we cannot always afford to be dependent on manual interactions of a person to do these critical operations.

### How it helps

The Kubernetes Operator is basically an abstraction, a model, that allows us to build resources that can be used to help us with the above mentioned problems. Typically, existing operators provide a set of new resources - known as CRDs (Custom Resource Definition) - as well as components that are responsible for keeping the actual state of the cluster in sync with the desired state. If we take a database cluster operator for instance, these components know exactly how to scale this cluster up and down and what to do if it crashes etc. This way we don't need to be experts in that specific technology in order to use it in our Kubernetes cluster and make use of scaling or other specific features.
