---
id: mj-ts56fsq9
slug: gitops
name:
  en: GitOps
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 以 Git 中声明的状态为准，自动让线上系统与之一致
  en: An operations approach where the desired state of systems is declared in version control and automatically reconciled with what is running.
checklist:
  - id: p1
    zh: 系统期望状态完整写在作为唯一事实来源的文件中，通常在 Git
    en: Desired system state is fully described in files in a source of truth, usually Git
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 自动化流程持续比对事实来源与线上系统
    en: Automated processes continuously compare the source of truth with the live system
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 通过部署或更新资源，消除差异使其与定义一致
    en: Differences are reconciled by deploying or updating resources to match the defined state
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 变更通过修改事实来源完成，而非直接改线上系统
    en: Changes are made by changing the source of truth, not by editing the live system
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: infrastructure-as-code
    boundary:
      zh: IaC 只是用代码定义基础设施，不要求持续自动调和线上状态
      en: IaC only defines infrastructure in code; it does not require continuous automated reconciliation of live state.
    src: ai-draft-claude-sonnet-5-5
  - term: devops
    boundary:
      zh: DevOps 是团队全流程负责的文化与方法，GitOps 是其中基于 Git 的具体实践
      en: DevOps is a broad culture of end-to-end team ownership; GitOps is a specific Git-based practice.
    src: ai-draft-claude-sonnet-5-5
  - term: self-healing
    boundary:
      zh: 自愈系统是自行从故障中恢复，不要求以 Git 中声明的状态为准
      en: Self-healing systems recover from failures on their own and need not reconcile against a state declared in Git.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 用 Git 管理部署
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Git 驱动的运维
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 提交代码就自动部署
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 配置即事实来源
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: deploy by committing to git
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: git as source of truth for infrastructure
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: 改Git就自动上线
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Git里改配置自动生效
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: deploy by git commit
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: git as source of truth for deployments
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply GitOps: describe the full desired state of applications and infrastructure in Git as the source of truth. Use an automated agent to continuously reconcile the live system to that state, and make changes only via commits.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用 GitOps：把应用和基础设施的完整期望状态写在 Git 中作为唯一事实来源，由自动化代理持续将线上系统调和到该状态，所有变更只通过提交完成。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:gitops
---

GitOps is a set of practices for managing software applications and infrastructure by continuously evaluating and reconciling their desired states as defined in a version control system such as Git against their actual state. Reconciling states includes changing the resources to match the defined state via deployment or updates.

In GitOps, the state or configuration of a system is fully described in files stored in the source of truth, usually the version control system. It could, however, be another source of truth, such as a Kubernetes Operator or Artifact Storage. The source of truth is evaluated by the automated processes that align the live system with the defined state. These processes adjust the live system as needed, ensuring consistency across applications, infrastructure, and operational tasks.

### Problem it addresses

Traditional approaches to managing infrastructure and application configurations can result in configuration drift, failed deployments, inconsistent environments, deployment failures, and difficulty tracking historical changes. These issues can cause instability and increase maintenance overhead. Configuration drift can be hard to detect and resolve without a source of truth governing it, increasing the time to resolve outages or failures.

### How it helps

GitOps helps organizations manage the entire infrastructure, application development, and deployment lifecycle using a single and unified process.

GitOps brings organizations several other advantages, such as transparency and traceability of changes, reliability and security through declarative states, and rollback, revert, and self-healing attributes.
