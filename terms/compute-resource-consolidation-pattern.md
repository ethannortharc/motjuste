---
id: mj-s0v9w2gr
slug: compute-resource-consolidation-pattern
name:
  zh: 计算资源整合（Compute Resource Consolidation）
  en: Compute Resource Consolidation
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 把多个任务合并到同一个计算单元里运行
  en: Consolidate multiple tasks or operations into one computational unit.
checklist:
  - id: p1
    zh: 多个任务或操作在同一个计算单元中运行
    en: Multiple tasks or operations run in a single computational unit
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 这些任务原本部署在各自独立的单元（如独立 Web 应用或虚拟机）中
    en: The tasks were previously deployed in separate units such as separate web apps or VMs
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 部署单元减少，从而降低托管成本和管理负担
    en: Fewer deployed units reduce hosting cost and management overhead
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 适用于经常空闲或单独运行不划算的任务
    en: Suited to tasks that are often idle or not cost effective on their own
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: bulkhead
    boundary:
      zh: 舱壁模式把资源隔离成独立分区以防故障扩散，方向与合并相反
      en: Bulkhead partitions resources into isolated pools to contain failures, the opposite direction from consolidating.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Compute Resource Consolidation pattern
    lang: en
    src: azure-architecture-center
  - text: 多任务合并部署
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 合并到一个实例跑
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 减少部署单元
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 小服务合并省钱
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: merge tasks into one instance
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: combine small services to save cost
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Compute Resource Consolidation: merge multiple tasks or operations that would each run in separate computational units into a single unit to cut hosting cost and management overhead.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用计算资源整合（Compute Resource Consolidation）：把原本各自独立部署的多个任务或操作合并到同一个计算单元中，以降低托管成本和管理复杂度。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: code-pattern/idle-jobs
    prompt: 'A company runs eight small background jobs (thumbnails, nightly reports, email sending and others), each on its own virtual machine, and most are idle most of the time. Write a deployment design. Approach: {{term}}.'
    output: outline
    zh: 公司有八个小后台任务（缩略图、夜间报表、发邮件等），每个单独一台虚拟机且大多闲着，写出部署设计，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: azure-architecture-center:compute-resource-consolidation
---

### Context and problem

A cloud application often implements different types of operations. Initially, you can organize these operations into separate computational units that are hosted and deployed individually. For example, you can deploy separate App Service web apps or separate virtual machines. This strategy can help simplify the logical design of the solution, but if you deploy a large number of computational units as part of the same application, this deployment can increase runtime hosting costs and make system management more complex.

### Solution

To help reduce costs, increase utilization, improve communication speed, and reduce management, you can consolidate multiple tasks or operations into a single computational unit.

### When to use

- Tasks aren't cost effective if they run in their own computational units.
- A task is often idle.
- It would be expensive to run a task in a dedicated unit.

### When not to use

- Tasks perform critical fault-tolerant operations.
- Tasks process highly sensitive or private data and require their own security context.
- Tasks need to run in their own isolated environment in a separate computational unit.

### Issues and considerations

- Scalability and elasticity: Many cloud solutions implement computational unit scalability and elasticity by starting and stopping instances of units. Don't group tasks that have conflicting scalability requirements in the same computational unit.
- Lifetime: The cloud infrastructure periodically recycles the virtual environment that hosts a computational unit. If there are many long-running tasks inside a computational unit, you might need to prevent the unit from being recycled until these tasks finish. Alternatively, use a checkpointing approach so that the tasks can stop cleanly and continue from where they were interrupted when the computational unit restarts.
- Release cadence: If the implementation or configuration of a task changes frequently, you might need to stop the computational unit that hosts the updated code, reconfigure and redeploy the unit, and then restart it. This process also requires you to stop, redeploy, and restart all other tasks within the same computational unit.
- Security: Tasks in the same computational unit might share the same security context and might be able to access the same resources. This setup requires a high level of trust between tasks and confidence that one task can't corrupt or adversely affect another. Additionally, if you increase the number of tasks that run in a computational unit, the attack surface of the unit increases. Each task is only as secure as the task with the most vulnerabilities.
- Fault tolerance: If one task in a computational unit fails or behaves abnormally, it can affect the other tasks in the same unit. For example, if one task fails to start correctly it can cause the entire startup logic for the computational unit to fail, and it can prevent other tasks in the same unit from running.
- Contention: Avoid introducing contention between tasks that compete for resources in the same computational unit. Tasks that share the same computational unit should exhibit different resource utilization characteristics. For example, two compute-intensive tasks shouldn't reside in the same computational unit and neither should two tasks that consume large amounts of memory. However, you can combine a compute-intensive task with a task that requires a large amount of memory.
