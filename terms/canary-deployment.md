---
id: mj-9df232j7
slug: canary-deployment
name:
  zh: 金丝雀部署
  en: Canary Deployment
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 先让少量流量用新版本，再逐步放量
  en: A release approach that first sends a small share of live traffic to the new version, then widens it.
checklist:
  - id: p1
    zh: 新旧两个版本并行运行：当前版本承接线上流量，另一个是更新版本
    en: 'Two versions run side by side: the current one with live traffic and the updated one'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 流量逐步切到新版本，例如 1%、10%、25%，直到 100%
    en: Traffic is shifted gradually to the new version, e.g. 1%, 10%, 25%, up to 100%
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 新版本在生产环境用真实流量验证并收集反馈
    en: The new version is tested in production with real traffic and feedback is gathered
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 出现问题时流量能迅速回退到稳定版本
    en: If problems appear, traffic is quickly rolled back to the stable version
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: blue-green-deployment
    boundary:
      zh: 蓝绿部署是两套环境整体一次切换流量，而不是逐步放量
      en: Blue-green switches all traffic between two full environments at once rather than gradually
    src: ai-draft-claude-sonnet-5-5
  - term: feature-toggle-pattern
    boundary:
      zh: 功能开关用开关在运行时启停功能，不需要按流量切换版本
      en: Feature Toggle turns features on or off at runtime with a switch, not by shifting traffic between versions
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 灰度发布
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 灰度上线
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 小流量试跑新版本
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 逐步放量发布
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: gradual rollout
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: percentage traffic rollout
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: staged release to a small user group
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a canary deployment: run the updated version alongside the stable one and shift live traffic gradually (e.g. 1%, 10%, 25%, 100%). Monitor the new version and roll traffic back quickly if errors appear.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用金丝雀部署（Canary Deployment）：让新版本与稳定版本并行运行，并逐步切换线上流量（如 1%、10%、25%、100%）。监控新版本，出现错误时迅速把流量回退。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:canary-deployment
---

Canary deployments is a deployment strategy that starts with two environments: one with live traffic and the other containing the updated code without live traffic. The traffic is gradually moved from the original version of the application to the updated version. It can start by moving 1% of live traffic, then 10%, 25%, and so on, until all traffic is running through the updated version. Organizations can test the new version of the software in production, get feedback, diagnose errors, and quickly rollback to the stable version if necessary.

The term “canary” refers to the "canary in a coal mine" practice where canary birds were taken into coal mines to keep miners safe. If odorless harmful gases were present, the bird would die, and the miners knew they had to evacuate quickly. Similarly, if something goes wrong with the updated code, live traffic is "evacuated" back to the original version.

### Problem it addresses

No matter how thorough the testing strategy, there are always some bugs discovered in production. Shifting 100% of traffic from one version of an app to another can lead to more impactful failures.

### How it helps

Canary deployments allow organizations to see how new software behaves in real-world scenarios before moving significant traffic to the new version. This strategy enables organizations to minimize downtime and quickly rollback in case of issues with the new deployment. It also allows more in-depth production application testing without a significant impact on the overall user experience.
