---
id: mj-ewb0s49b
slug: self-healing
name:
  zh: 自愈
  en: Self Healing
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 系统发生故障后无需人工介入就能自动恢复
  en: A self-healing system is capable of recovering from certain types of failure without any human intervention.
checklist:
  - id: p1
    zh: 无需人工介入即可从某些故障中恢复
    en: Recovers from certain failures without human intervention
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 有持续运行的收敛或控制循环
    en: Has a convergence or control loop running continuously
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 将实际状态与运维人员设定的期望状态比较
    en: Compares actual state against the desired state set by operators
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 发现差异时采取纠正动作，例如启动缺失的实例
    en: Takes corrective action on a difference, e.g. starting missing instances
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: container-orchestration
    boundary:
      zh: 容器编排是管理容器部署与调度的工具，自愈只是其可提供的能力之一
      en: Container orchestration manages deploying and scheduling containers; self-healing is just one capability it can provide.
    src: ai-draft-claude-sonnet-5-5
  - term: gitops
    boundary:
      zh: GitOps 以 Git 中的声明为期望状态来管理系统，自愈指系统自动纠偏恢复这一行为
      en: GitOps manages systems with Git as the desired state; self-healing is the automatic correction behavior itself.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 自动修复
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 故障自动恢复
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 挂了自己拉起来
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 自动重启恢复
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: auto-recovery
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: system that fixes itself
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: automatic failure recovery
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Make the system self-healing: run a control loop that compares actual state to the desired state and takes corrective action, such as starting missing instances, without human intervention.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 让系统具备自愈（Self Healing）能力：运行控制循环，持续比较实际状态与期望状态，发现差异就自动纠正（如启动缺失的实例），无需人工介入。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:self-healing
---

A self-healing system is capable of recovering from certain types of failure without any human intervention. It has a "convergence" or "control" loop that actively looks at the system’s actual state and compares it to the state that the operators initially desired. If there is a difference (e.g., fewer application instances are running than desired), it will take corrective action (e.g., start new instances).
