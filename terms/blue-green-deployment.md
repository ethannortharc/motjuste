---
id: mj-y5snty9j
slug: blue-green-deployment
name:
  zh: 蓝绿部署
  en: Blue Green Deployment
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 同时备好新旧两套环境，把流量从旧的切到新的，更新时几乎不停机
  en: Keeps the old and the new version in two identical environments and switches the traffic over, so that an update causes almost no downtime.
checklist:
  - id: p1
    zh: 维护名为蓝和绿的两套环境
    en: Two environments, called blue and green, are maintained
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 一套承接生产流量，另一套用来更新
    en: One serves production traffic while the other is updated
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 空闲环境在接入流量前先完成测试
    en: The idle environment is tested before it takes traffic
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 流量被切换过去，通常借助负载均衡器
    en: Traffic is switched over, often via a load balancer
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 切换通常是整套环境一次完成
    en: The switch usually covers the entire environment at once
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: canary-deployment
    boundary:
      zh: 金丝雀部署先让少量用户用新版并逐步扩大，而不是整体一次切换
      en: Canary deployment shifts a small share of users to the new version gradually, instead of switching everything at once.
    src: ai-draft-claude-sonnet-5-5
  - term: continuous-deployment
    boundary:
      zh: 持续部署指通过测试的改动自动上线，不规定双环境切换
      en: Continuous deployment automatically releases passing changes and does not require two switchable environments.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 两套环境切换发布
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 蓝绿发布
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 新旧环境一键切换
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 零停机切换部署
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: blue/green release
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: switch traffic between two environments
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use blue-green deployment: keep two identical production environments, deploy and test the new version on the idle one, then switch all traffic over, typically via a load balancer, with minimal downtime.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用蓝绿部署（blue-green deployment）：维护两套相同的生产环境，在空闲环境部署并测试新版本，然后通常通过负载均衡器把全部流量一次切换过去，停机时间最小。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-opus-5-6
upstream_key: cncf-glossary:blue-green-deployment
---

Blue-green deployment is a strategy for updating running computer systems with minimal downtime. The operator maintains two environments, dubbed “blue” and “green”. One serves production traffic (the version all users are currently using), whilst the other is updated. Once testing has concluded on the non-active (green) environment, production traffic is switched over (often via the use of a load balancer). Note that blue-green deployment usually means switching the entire environments, comprising many services, all at once. Confusingly, sometimes the term is used with regard to individual services within a system. To avoid this ambiguity, the term “zero-downtime deployment” is preferred when referring to individual components.

### Problem it addresses

Blue-green deployments allow minimal downtime when updating software that must be changed in "lockstep" owing to a lack of backwards compatibility. For example, blue-green deployment would be appropriate for an online store consisting of a website and a database that needs to be updated, but the new version of the database doesn’t work with the old version of the website, and vice versa. In this instance, both need to be changed at the same time. If this was done on the production system, customers would notice downtime.

### How it helps

Blue-green deployment is an appropriate strategy for non-cloud native software that needs to be updated with minimal downtime. However, its use is normally a "smell" that legacy software needs to be re-engineered so that components can be updated individually.
